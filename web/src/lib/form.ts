export type FormKind = 'orcamento' | 'candidatura';

// Cole os IDs dos formulários criados em https://formspree.io (ex.: https://formspree.io/f/abcdwxyz)
export const ENDPOINT: Record<FormKind, string> = {
  orcamento: 'https://formspree.io/f/SEU_ID_AQUI',
  candidatura: 'https://formspree.io/f/SEU_ID_AQUI'
};

/** Junta os campos repetidos, ignora vazios e o campo antisspam, e acrescenta assunto e origem. */
export function payload(kind: FormKind, entries: Iterable<[string, FormDataEntryValue]>): Record<string, string> {
  const data: Record<string, string> = {};
  for (const [key, raw] of entries) {
    const value = typeof raw === 'string' ? raw.trim() : '';
    if (!value || key === '_gotcha') continue;
    data[key] = data[key] ? `${data[key]}, ${value}` : value;
  }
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

/** Corpo do email usado enquanto não há endpoint configurado. */
export const mailBody = (data: Record<string, string>) =>
  Object.entries(data)
    .filter(([key]) => key[0] !== '_')
    .map(([key, value]) => `${key}: ${value}`)
    .join('\n');
