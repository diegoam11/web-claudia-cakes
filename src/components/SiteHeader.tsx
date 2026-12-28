import Image from 'next/image';
import Link from 'next/link';
import { WhatsappLink } from '@/components/WhatsappLink';

export function SiteHeader() {
  return (
    <header className="sticky top-0 z-30 border-b border-stone-200/80 bg-cream/90 backdrop-blur-md">
      <div className="mx-auto grid max-w-6xl grid-cols-1 items-center px-5 py-2 md:grid-cols-3 md:px-8 md:py-2.5">
        <div className="hidden items-center gap-2 text-xs font-medium tracking-wide text-muted md:flex">
          <span className="inline-block h-2 w-2 rounded-full bg-berry/80" aria-hidden="true" />
          <span>Ventanilla · Lima, Perú</span>
        </div>

        <div className="flex justify-center">
          <Link
            href="/"
            aria-label="Inicio — Claudia Cakes"
            className="inline-flex items-center transition-opacity hover:opacity-90"
          >
            <Image
              src="/images/logo.png"
              alt="Logo de Claudia Cakes, tortas y cupcakes personalizados en Ventanilla, Lima"
              width={200}
              height={118}
              priority
              className="h-auto w-24 md:w-28"
            />
          </Link>
        </div>

        <div className="hidden justify-end md:flex">
          <WhatsappLink
            ariaLabel="Cotizar por WhatsApp"
            className="inline-flex items-center gap-2 rounded-full bg-berry px-5 py-2.5 text-sm font-semibold text-white shadow-sm transition-all duration-200 hover:-translate-y-0.5 hover:bg-berry-dark hover:shadow-md"
          >
            <Image
              src="/images/whatsapp.svg"
              alt=""
              width={18}
              height={18}
              className="h-4 w-4 brightness-0 invert"
            />
            <span>Cotizar pedido</span>
          </WhatsappLink>
        </div>
      </div>
    </header>
  );
}
