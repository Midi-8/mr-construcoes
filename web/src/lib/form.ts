export type FormKind = 'orcamento' | 'candidatura';

// Cole os IDs dos formulários criados em https://formspree.io (ex.: https://formspree.io/f/abcdwxyz)
export const ENDPOINT: Record<FormKind, string> = {
  orcamento: 'https://formspree.io/f/SEU_ID_AQUI',
  candidatura: 'https://formspree.io/f/SEU_ID_AQUI'
};

/**
 * Opções preparadas em aberto (desativadas por defeito).
 * Para ligar qualquer opção após aprovação, basta mudar o respetivo valor de `false` para `true`.
 */
export type FormFeatures = {
  /** Permite submeter indicando apenas telefone OU email (torna o segundo contacto opcional). */
  optionalContact: boolean;
  /** Substitui o campo livre de especialidade por uma lista fechada com a opção "Outra" + campo complementar. */
  specialtyListWithOther: boolean;
  /** Ativa o campo de anexo de CV (PDF, DOC, DOCX até 5 MB) na candidatura. */
  cvAttachment: boolean;
  /** Ativa o campo de anexo de plantas/fotografias (PDF, JPG, PNG, WEBP até 5 MB por ficheiro) no orçamento. */
  projectAttachments: boolean;
};

export const FORM_FEATURES: FormFeatures = {
  optionalContact: false,
  specialtyListWithOther: false,
  cvAttachment: false,
  projectAttachments: false
};

export const SPECIALTY_OTHER = 'Outra';

export const MAX_FILE_BYTES = 5 * 1024 * 1024;

export const ALLOWED_EXTENSIONS: Record<'cv' | 'anexos', string[]> = {
  cv: ['.pdf', '.doc', '.docx'],
  anexos: ['.pdf', '.jpg', '.jpeg', '.png', '.webp']
};

export type ValidationMessages = {
  required: string;
  email: string;
  phone: string;
  types: string;
  contact: string;
  fileType: string;
  fileSize: string;
};

export type FileLike = { name: string; size: number; type?: string };

const EMAIL_RE = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
const digitsCount = (s: string) => (s.match(/\d/g) ?? []).length;

const isFileLike = (v: unknown): v is FileLike =>
  typeof v === 'object' && v !== null && 'name' in v && 'size' in v && typeof (v as FileLike).name === 'string' && typeof (v as FileLike).size === 'number';

const hasAllowedExt = (name: string, kind: 'cv' | 'anexos') => {
  const lower = name.toLowerCase();
  return ALLOWED_EXTENSIONS[kind].some((ext) => lower.endsWith(ext));
};

/** Valida campos obrigatórios, formatos de contacto e opções preparadas, devolvendo erros por campo. */
export function validateForm(
  kind: FormKind,
  entries: Iterable<[string, FormDataEntryValue | FileLike]>,
  messages: ValidationMessages,
  features: FormFeatures = FORM_FEATURES
): Record<string, string> {
  const values: Record<string, string[]> = {};
  const files: Record<string, FileLike[]> = {};

  for (const [key, raw] of entries) {
    if (key === '_gotcha') continue;
    if (typeof raw === 'string') {
      const trimmed = raw.trim();
      if (trimmed) (values[key] ??= []).push(trimmed);
    } else if (isFileLike(raw) && raw.size > 0 && raw.name) {
      (files[key] ??= []).push(raw);
    }
  }

  const first = (key: string) => values[key]?.[0] ?? '';
  const errors: Record<string, string> = {};

  if (!first('nome')) errors.nome = messages.required;

  const email = first('email');
  const phone = first('telefone');

  if (kind === 'orcamento') {
    if (!first('localizacao')) errors.localizacao = messages.required;

    if (features.optionalContact) {
      if (!email && !phone) {
        errors.telefone = messages.contact;
        errors.email = messages.contact;
      }
    } else {
      if (!email) errors.email = messages.required;
      if (!phone) errors.telefone = messages.required;
    }

    if (email && !EMAIL_RE.test(email)) errors.email = messages.email;
    if (phone && digitsCount(phone) < 7) errors.telefone = messages.phone;

    if (!(values.tipo_obra?.length)) errors.tipo_obra = messages.types;
    if (!first('mensagem')) errors.mensagem = messages.required;

    if (features.projectAttachments && files.anexos?.length) {
      for (const f of files.anexos) {
        if (!hasAllowedExt(f.name, 'anexos')) {
          errors.anexos = messages.fileType;
          break;
        }
        if (f.size > MAX_FILE_BYTES) {
          errors.anexos = messages.fileSize;
          break;
        }
      }
    }
  } else {
    if (features.optionalContact) {
      if (!phone && !email) {
        errors.telefone = messages.contact;
        errors.email = messages.contact;
      }
    } else if (!phone) {
      errors.telefone = messages.required;
    }

    if (phone && digitsCount(phone) < 7) errors.telefone = messages.phone;
    if (email && !EMAIL_RE.test(email)) errors.email = messages.email;

    if (!first('residencia')) errors.residencia = messages.required;

    const spec = first('especialidade');
    if (!spec) {
      errors.especialidade = messages.required;
    } else if (features.specialtyListWithOther && spec === SPECIALTY_OTHER && !first('especialidade_outra')) {
      errors.especialidade_outra = messages.required;
    }

    if (!first('experiencia')) errors.experiencia = messages.required;
    if (!first('disponibilidade')) errors.disponibilidade = messages.required;
    if (!first('mercado')) errors.mercado = messages.required;

    if (features.cvAttachment && files.cv?.length) {
      for (const f of files.cv) {
        if (!hasAllowedExt(f.name, 'cv')) {
          errors.cv = messages.fileType;
          break;
        }
        if (f.size > MAX_FILE_BYTES) {
          errors.cv = messages.fileSize;
          break;
        }
      }
    }
  }

  return errors;
}

/** Indica se existem ficheiros anexados válidos no formulário (para envio multipart). */
export function hasUploadedFiles(entries: Iterable<[string, FormDataEntryValue | FileLike]>): boolean {
  for (const [, raw] of entries) {
    if (typeof raw !== 'string' && isFileLike(raw) && raw.size > 0 && raw.name) return true;
  }
  return false;
}

/** Junta os campos repetidos, resolve especialidade "Outra" e anexos, ignora vazios/antisspam e acrescenta assunto e origem. */
export function payload(kind: FormKind, entries: Iterable<[string, FormDataEntryValue | FileLike]>): Record<string, string> {
  const data: Record<string, string> = {};
  for (const [key, raw] of entries) {
    if (key === '_gotcha') continue;
    if (typeof raw === 'string') {
      const value = raw.trim();
      if (!value) continue;
      data[key] = data[key] ? `${data[key]}, ${value}` : value;
    } else if (isFileLike(raw) && raw.size > 0 && raw.name) {
      const kb = Math.max(1, Math.round(raw.size / 1024));
      const label = `${raw.name} (${kb} KB)`;
      data[key] = data[key] ? `${data[key]}, ${label}` : label;
    }
  }

  if (data.especialidade === SPECIALTY_OTHER && data.especialidade_outra) {
    data.especialidade = `${SPECIALTY_OTHER}: ${data.especialidade_outra}`;
  }
  delete data.especialidade_outra;

  const who = data.nome || 'Sem nome';
  data.origem = kind === 'orcamento' ? 'Pedido de orçamento' : 'Candidatura';
  data._subject =
    kind === 'orcamento'
      ? `Pedido de orçamento - site: ${data.tipo_obra || 'Geral'} (${who})`
      : `Candidatura - site: ${data.especialidade || 'Geral'} (${who})`;
  if (data.email) data._replyto = data.email;
  data.politica_privacidade = 'Aceite';
  return data;
}

/** Gera o resumo legível para o painel de confirmação após envio. */
export function confirmationSummary(kind: FormKind, data: Record<string, string>): { subject: string; detail: string } {
  const who = data.nome || '';
  const detail =
    kind === 'orcamento'
      ? [who, data.tipo_obra, data.localizacao].filter(Boolean).join(' · ')
      : [who, data.especialidade, data.mercado].filter(Boolean).join(' · ');
  return { subject: data._subject, detail };
}

/** Corpo do email usado enquanto não há endpoint configurado. */
export const mailBody = (data: Record<string, string>) =>
  Object.entries(data)
    .filter(([key]) => key[0] !== '_')
    .map(([key, value]) => `${key}: ${value}`)
    .join('\n');
