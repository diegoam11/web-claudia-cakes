import { WhatsappLink } from '@/components/WhatsappLink';
import { SITE_NAME, TIKTOK_URL } from '@/lib/constants';

export function SiteFooter() {
  const year = new Date().getFullYear();

  return (
    <footer className="mt-16 border-t border-stone-200/80 bg-white/70 py-10">
      <div className="mx-auto flex max-w-6xl flex-col items-center gap-3 px-5 text-center">
        <p className="font-serif text-base text-cocoa">{SITE_NAME}</p>
        <p className="text-sm text-muted">Ventanilla, Mi Perú, Puente Piedra y Callao · Perú</p>

        <div className="mt-1 flex items-center gap-4 text-xs font-medium text-muted">
          <WhatsappLink className="transition-colors hover:text-berry">WhatsApp</WhatsappLink>
          <span aria-hidden="true">·</span>
          <a
            href={TIKTOK_URL}
            target="_blank"
            rel="noopener noreferrer"
            className="transition-colors hover:text-berry"
          >
            TikTok
          </a>
        </div>

        <p className="mt-2 text-xs text-muted">
          © {year} {SITE_NAME}. Todos los derechos reservados.
        </p>
      </div>
    </footer>
  );
}
