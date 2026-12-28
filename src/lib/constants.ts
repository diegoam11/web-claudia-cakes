export const SITE_NAME = 'Claudia Cakes';
export const WHATSAPP_PHONE = '51906147232';
export const WHATSAPP_DISPLAY_PHONE = '+51 906 147 232';
export const TIKTOK_URL = 'https://www.tiktok.com/@clau7397';
export const DEFAULT_PAGE_SIZE = 9;

export function getSiteUrl(): string {
  const raw = process.env.NEXT_PUBLIC_SITE_URL || 'https://www.claudiacakes.site';
  return raw.replace(/\/+$/, '');
}

export function buildWhatsappUrl(cakeName?: string): string {
  const message = cakeName
    ? `Hola! 😊 vi la torta "${cakeName}" 🎂 en su web y quería consultar`
    : 'Hola! 😊 vi sus tortas 🎂 y quería consultar';
  return `https://api.whatsapp.com/send?phone=${WHATSAPP_PHONE}&text=${encodeURIComponent(message)}`;
}
