'use client';

import { useRef, useState, type FormEvent, type ReactNode } from 'react';
import { ENDPOINT, mailBody, payload, type FormKind } from '@/lib/form';
import { EMAIL } from '@/lib/site';

type Labels = { send: string; sending: string; ok: string; error: string; invalid: string; mail: string };
type Status = { text: string; kind: 'ok' | 'err' } | null;

export function Form({ kind, labels, children }: { kind: FormKind; labels: Labels; children: ReactNode }) {
  const [status, setStatus] = useState<Status>(null);
  const [busy, setBusy] = useState(false);
  const statusRef = useRef<HTMLParagraphElement>(null);

  const clear = (e: FormEvent<HTMLFormElement>) => {
    const el = e.target as HTMLElement;
    el.removeAttribute('aria-invalid');
    el.closest('fieldset')?.removeAttribute('aria-invalid');
  };

  async function submit(e: FormEvent<HTMLFormElement>) {
    e.preventDefault();
    const form = e.currentTarget;
    if (busy || (form.elements.namedItem('_gotcha') as HTMLInputElement).value) return;

    form.querySelectorAll<HTMLInputElement>('input[required], textarea[required]').forEach((el) => {
      if (!el.value.trim()) el.value = '';
    });
    const bad = [...form.querySelectorAll<HTMLElement>('input:invalid, select:invalid, textarea:invalid')];
    // Grupo de caixas: pelo menos uma marcada.
    form.querySelectorAll<HTMLElement>('fieldset').forEach((group) => {
      if (group.querySelector(':checked')) return;
      group.setAttribute('aria-invalid', 'true');
      bad.push(group.querySelector('input')!);
    });
    if (bad.length) {
      bad.forEach((el) => el.closest('fieldset') || el.setAttribute('aria-invalid', 'true'));
      bad.sort((a, b) => (a.compareDocumentPosition(b) & Node.DOCUMENT_POSITION_FOLLOWING ? -1 : 1))[0].focus();
      setStatus({ text: labels.invalid, kind: 'err' });
      return;
    }

    const data = payload(kind, new FormData(form));
    if (ENDPOINT[kind].includes('SEU_ID')) {
      setStatus({ text: labels.mail, kind: 'ok' });
      location.href = `mailto:${EMAIL}?subject=${encodeURIComponent(data._subject)}&body=${encodeURIComponent(mailBody(data))}`;
      return;
    }

    setBusy(true);
    setStatus(null);
    try {
      const res = await fetch(ENDPOINT[kind], {
        method: 'POST',
        headers: { 'Content-Type': 'application/json', Accept: 'application/json' },
        body: JSON.stringify(data),
        signal: AbortSignal.timeout(15000)
      });
      const body = await res.json().catch(() => ({}));
      if (!res.ok || body.errors?.length) throw new Error(String(res.status));
      form.reset();
      setStatus({ text: labels.ok, kind: 'ok' });
    } catch {
      setStatus({ text: labels.error, kind: 'err' });
    } finally {
      setBusy(false);
      statusRef.current?.focus({ preventScroll: true });
    }
  }

  return (
    <form className="form" noValidate onSubmit={submit} onInput={clear}>
      <input className="hp" type="text" name="_gotcha" tabIndex={-1} autoComplete="off" aria-hidden="true" />
      {children}
      <button className="btn btn--area" type="submit" disabled={busy} aria-busy={busy}>{busy ? labels.sending : labels.send}</button>
      <p ref={statusRef} className={`status ${status?.kind ?? ''}`} role={status?.kind === 'err' ? 'alert' : 'status'} tabIndex={-1}>{status?.text}</p>
    </form>
  );
}
