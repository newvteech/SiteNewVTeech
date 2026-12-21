import { whatsapp } from '../data/content.js';

// Monta o link do WhatsApp (wa.me) com a mensagem já escrita.
export const waNumber = () => whatsapp.number.replace(/\D/g, '');
export const hasWhatsapp = () => waNumber().length >= 12;
export const waLink = (text) => {
  const base = `https://wa.me/${waNumber()}`;
  return text ? `${base}?text=${encodeURIComponent(text)}` : base;
};

// Abre o WhatsApp numa nova aba. Não usar 'noopener' nem fallback para a
// mesma aba: com 'noopener', window.open retorna null mesmo quando a aba
// abre, e o fallback navegava a aba atual também (abertura duplicada).
export function openWhatsapp(text) {
  const link = waLink(text);
  const win = window.open(link, '_blank');
  if (win) win.opener = null;
  return link;
}
