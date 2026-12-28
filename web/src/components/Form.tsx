'use client';

import { useEffect, useRef, useState, type FormEvent, type ReactNode } from 'react';
import type { FormLabels } from '@/components/fields';
import {
  confirmationSummary,
  ENDPOINT,
  hasUploadedFiles,
  mailBody,
  payload,
  SPECIALTY_OTHER,
  validateForm,
  type FormKind
} from '@/lib/form';
import { EMAIL } from '@/lib/site';

type Status = { text: string; kind: 'err' } | null;
type Confirmed = { title: string; text: string; detail: string } | null;

function setFieldError(form: HTMLFormElement, name: string, message: string) {
  const msgEl = form.querySelector<HTMLElement>(`[data-err-for="${name}"]`);
  if (msgEl) msgEl.textContent = message;
  const wrap = form.querySelector<HTMLElement>(`[data-field="${name}"]`);
  if (!wrap) return;
  if (wrap.tagName === 'FIELDSET') {
    if (message) wrap.setAttribute('aria-invalid', 'true');
    else wrap.removeAttribute('aria-invalid');
  } else {
    const control = wrap.querySelector<HTMLElement>('input, select, textarea');
    if (control) {
      if (message) control.setAttribute('aria-invalid', 'true');
      else control.removeAttribute('aria-invalid');
    }
  }
}

function clearAllErrors(form: HTMLFormElement) {
  form.querySelectorAll<HTMLElement>('[data-err-for]').forEach((el) => { el.textContent = ''; });
  form.querySelectorAll<HTMLElement>('[aria-invalid]').forEach((el) => el.removeAttribute('aria-invalid'));
}

export function Form({ kind, labels, children }: { kind: FormKind; labels: FormLabels; children: ReactNode }) {
  const [status, setStatus] = useState<Status>(null);
  const [confirmed, setConfirmed] = useState<Confirmed>(null);
  const [busy, setBusy] = useState(false);
  const formRef = useRef<HTMLFormElement>(null);
  const statusRef = useRef<HTMLParagraphElement>(null);
  const confirmRef = useRef<HTMLDivElement>(null);

  // Pré-preenche vaga selecionada na secção "Oportunidades disponíveis" em Recrutamento.
  useEffect(() => {
    if (kind !== 'candidatura') return;
    const onClick = (e: MouseEvent) => {
      const trigger = (e.target as HTMLElement | null)?.closest<HTMLElement>('[data-apply-role]');
      const form = formRef.current;
      if (!trigger || !form) return;
      setConfirmed(null);
      setStatus(null);
      clearAllErrors(form);

      const role = trigger.dataset.applyRole ?? '';
      const market = trigger.dataset.applyMarket ?? '';

      const marketSelect = form.elements.namedItem('mercado') as HTMLSelectElement | null;
      if (marketSelect && market) marketSelect.value = market;

      const specControl = form.elements.namedItem('especialidade') as HTMLInputElement | HTMLSelectElement | null;
      const otherBox = form.querySelector<HTMLElement>('[data-specialty-other]');
      const otherInput = form.elements.namedItem('especialidade_outra') as HTMLInputElement | null;
      if (specControl) {
        if (!role) {
          specControl.value = '';
          if (otherBox) otherBox.hidden = true;
          if (otherInput) otherInput.value = '';
        } else if (specControl instanceof HTMLSelectElement) {
          const match = [...specControl.options].find((o) => o.value.toLowerCase() === role.toLowerCase());
          if (match) {
            specControl.value = match.value;
            if (otherBox) otherBox.hidden = true;
            if (otherInput) otherInput.value = '';
          } else {
            specControl.value = SPECIALTY_OTHER;
            if (otherBox) otherBox.hidden = false;
            if (otherInput) otherInput.value = role;
          }
        } else {
          specControl.value = role;
        }
      }

      requestAnimationFrame(() => {
        (form.elements.namedItem('nome') as HTMLElement | null)?.focus({ preventScroll: true });
      });
    };
    document.addEventListener('click', onClick);
    return () => document.removeEventListener('click', onClick);
  }, [kind]);

  const onFieldChange = (e: FormEvent<HTMLFormElement>) => {
    const form = e.currentTarget;
    const target = e.target as HTMLInputElement | HTMLSelectElement | HTMLTextAreaElement;
    if (target.matches('[data-specialty-select]')) {
      const otherBox = form.querySelector<HTMLElement>('[data-specialty-other]');
      if (otherBox) {
        const showOther = target.value === SPECIALTY_OTHER;
        otherBox.hidden = !showOther;
        if (!showOther) {
          const otherInput = form.elements.namedItem('especialidade_outra') as HTMLInputElement | null;
          if (otherInput) otherInput.value = '';
          setFieldError(form, 'especialidade_outra', '');
        }
      }
    }
    if (target.name) {
      setFieldError(form, target.name, '');
      if (target.name === 'email' || target.name === 'telefone') {
        setFieldError(form, 'email', '');
        setFieldError(form, 'telefone', '');
      }
    }
    if (status && !form.querySelector('[aria-invalid="true"]')) setStatus(null);
  };

  async function submit(e: FormEvent<HTMLFormElement>) {
    e.preventDefault();
    const form = e.currentTarget;
    if (busy || (form.elements.namedItem('_gotcha') as HTMLInputElement).value) return;

    setConfirmed(null);
    clearAllErrors(form);

    form.querySelectorAll<HTMLInputElement | HTMLTextAreaElement>('input[type="text"], input[type="email"], input[type="tel"], textarea').forEach((el) => {
      if (!el.value.trim()) el.value = '';
    });

    const formData = new FormData(form);
    const errors = validateForm(kind, formData, labels.validation);
    const badNames = Object.keys(errors);

    if (badNames.length) {
      for (const [name, msg] of Object.entries(errors)) {
        setFieldError(form, name, msg);
      }
      const firstInvalid = form.querySelector<HTMLElement>(
        'input[aria-invalid="true"], select[aria-invalid="true"], textarea[aria-invalid="true"], fieldset[aria-invalid="true"] input'
      );
      firstInvalid?.focus();
      setStatus({ text: labels.invalid, kind: 'err' });
      return;
    }

    const data = payload(kind, formData);
    const summary = confirmationSummary(kind, data);

    if (ENDPOINT[kind].includes('SEU_ID')) {
      setStatus(null);
      setConfirmed({ title: labels.okTitle, text: labels.mail, detail: summary.detail });
      requestAnimationFrame(() => {
        confirmRef.current?.scrollIntoView({ behavior: 'smooth', block: 'nearest' });
        confirmRef.current?.focus({ preventScroll: true });
      });
      location.href = `mailto:${EMAIL}?subject=${encodeURIComponent(data._subject)}&body=${encodeURIComponent(mailBody(data))}`;
      return;
    }

    setBusy(true);
    setStatus(null);
    try {
      const multipart = hasUploadedFiles(formData);
      let reqInit: RequestInit;
      if (multipart) {
        formData.set('origem', data.origem);
        formData.set('_subject', data._subject);
        formData.set('politica_privacidade', data.politica_privacidade);
        if (data._replyto) formData.set('_replyto', data._replyto);
        if (data.especialidade) formData.set('especialidade', data.especialidade);
        formData.delete('especialidade_outra');
        formData.delete('_gotcha');
        reqInit = {
          method: 'POST',
          headers: { Accept: 'application/json' },
          body: formData,
          signal: AbortSignal.timeout(20000)
        };
      } else {
        reqInit = {
          method: 'POST',
          headers: { 'Content-Type': 'application/json', Accept: 'application/json' },
          body: JSON.stringify(data),
          signal: AbortSignal.timeout(15000)
        };
      }

      const res = await fetch(ENDPOINT[kind], reqInit);
      const body = await res.json().catch(() => ({}));
      if (!res.ok || body.errors?.length) throw new Error(String(res.status));

      form.reset();
      const otherBox = form.querySelector<HTMLElement>('[data-specialty-other]');
      if (otherBox) otherBox.hidden = true;
      setConfirmed({ title: labels.okTitle, text: labels.ok, detail: summary.detail });
      requestAnimationFrame(() => {
        confirmRef.current?.scrollIntoView({ behavior: 'smooth', block: 'nearest' });
        confirmRef.current?.focus({ preventScroll: true });
      });
    } catch {
      setStatus({ text: labels.error, kind: 'err' });
      requestAnimationFrame(() => statusRef.current?.focus({ preventScroll: true }));
    } finally {
      setBusy(false);
    }
  }

  return (
    <form ref={formRef} className="form" noValidate onSubmit={submit} onInput={onFieldChange} onChange={onFieldChange}>
      <input className="hp" type="text" name="_gotcha" tabIndex={-1} autoComplete="off" aria-hidden="true" />
      {children}
      <button className="btn btn--area" type="submit" disabled={busy} aria-busy={busy}>{busy ? labels.sending : labels.send}</button>
      {status && <p ref={statusRef} className={`status ${status.kind}`} role="alert" tabIndex={-1}>{status.text}</p>}
      {confirmed && (
        <div ref={confirmRef} className="form-confirm" role="status" aria-live="polite" tabIndex={-1}>
          <div className="form-confirm-head">
            <span className="form-confirm-ico" aria-hidden="true">
              <svg className="ico" viewBox="0 0 24 24"><path d="M5 12.5l4.5 4.5L19 7.5" /></svg>
            </span>
            <div>
              <h3>{confirmed.title}</h3>
              <p>{confirmed.text}</p>
              {confirmed.detail && <p className="form-confirm-meta">{confirmed.detail}</p>}
            </div>
          </div>
          <button type="button" className="link" onClick={() => setConfirmed(null)}>{labels.reset}</button>
        </div>
      )}
    </form>
  );
}
