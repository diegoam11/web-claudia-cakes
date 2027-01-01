import Image from 'next/image';
import { WhatsappLink } from '@/components/WhatsappLink';
import type { CakeResponse } from '@/types/catalog';

interface HeroBannerProps {
  featuredCakes: CakeResponse[];
  totalCakes: number;
}

export function HeroBanner({ featuredCakes, totalCakes }: HeroBannerProps) {
  const hasShowcase = featuredCakes.length >= 3;
  const [primaryCake, secondaryCake, tertiaryCake] = featuredCakes;

  return (
    <section
      aria-label="Presentación"
      className="relative overflow-hidden border-b border-stone-200/80 bg-cream"
    >
      <div
        className="pointer-events-none absolute inset-0 bg-[radial-gradient(ellipse_at_top_right,rgba(230,164,180,0.24),transparent_55%),radial-gradient(ellipse_at_bottom_left,rgba(213,4,87,0.05),transparent_50%)]"
        aria-hidden="true"
      />

      <div
        className={`relative mx-auto max-w-6xl px-5 py-12 md:px-8 lg:py-16 ${
          hasShowcase
            ? 'grid grid-cols-1 items-center gap-10 lg:grid-cols-12 lg:gap-12'
            : 'mx-auto max-w-2xl text-center'
        }`}
      >
        <div className={hasShowcase ? 'text-center lg:col-span-6 lg:text-left' : 'text-center'}>
          <div
            className={`mb-4 inline-flex items-center gap-2.5 text-xs font-semibold tracking-[0.16em] text-berry uppercase ${
              hasShowcase ? 'justify-center lg:justify-start' : 'justify-center'
            }`}
          >
            <span className="h-0.5 w-7 rounded-full bg-berry" aria-hidden="true" />
            <span>Pastelería en Ventanilla</span>
          </div>

          <h1 className="font-serif text-4xl leading-[1.15] font-normal tracking-tight text-cocoa sm:text-5xl">
            Tu idea, hecha torta
          </h1>

          <p
            className={`mt-4 max-w-md text-base leading-relaxed text-muted md:text-lg ${
              hasShowcase ? 'mx-auto lg:mx-0' : 'mx-auto'
            }`}
          >
            Tortas y cupcakes personalizados a pedido en Ventanilla, Puente Piedra y Callao.
          </p>

          <div
            className={`mt-7 flex flex-col gap-3 sm:flex-row sm:justify-center ${
              hasShowcase ? 'lg:justify-start' : ''
            }`}
          >
            <WhatsappLink
              ariaLabel="Cotizar por WhatsApp"
              className="inline-flex items-center justify-center gap-2 rounded-full bg-berry px-6 py-3.5 text-sm font-semibold text-white shadow-sm transition-all duration-200 hover:-translate-y-0.5 hover:bg-berry-dark hover:shadow-md"
            >
              <Image
                src="/images/whatsapp.svg"
                alt=""
                width={18}
                height={18}
                className="h-4 w-4 brightness-0 invert"
              />
              <span>Cotizar por WhatsApp</span>
            </WhatsappLink>

            <a
              href="#cakes"
              className="inline-flex items-center justify-center rounded-full border border-stone-200 bg-white px-6 py-3.5 text-sm font-medium text-cocoa transition-all duration-200 hover:-translate-y-0.5 hover:border-blush hover:text-berry"
            >
              Ver catálogo
            </a>
          </div>

          <div
            className={`mt-7 flex flex-wrap items-center justify-center gap-x-5 gap-y-2 text-xs font-medium text-muted ${
              hasShowcase ? 'lg:justify-start' : ''
            }`}
          >
            <span>Diseños 100% personalizados</span>
            <span aria-hidden="true" className="text-blush">
              •
            </span>
            <span>
              {totalCakes > 0
                ? `+${totalCakes} creaciones en catálogo`
                : 'Ventanilla, Puente Piedra y Callao'}
            </span>
          </div>
        </div>

        {hasShowcase && (
          <div className="mx-auto grid w-full max-w-md grid-cols-12 items-center gap-3.5 sm:max-w-lg lg:col-span-6 lg:max-w-none md:gap-4">
            <a
              href="#cakes"
              aria-label={`Ver ${primaryCake.name} en el catálogo`}
              className="group relative col-span-7 aspect-[4/5] overflow-hidden rounded-2xl border border-stone-200/70 bg-white shadow-[0_14px_40px_rgba(74,51,45,0.09)] transition-transform duration-300 hover:-translate-y-1"
            >
              <Image
                src={primaryCake.imageUrl}
                alt={`${primaryCake.name} — Claudia Cakes`}
                fill
                priority
                fetchPriority="high"
                sizes="(max-width: 1024px) 55vw, 28vw"
                className="object-contain p-3 transition-transform duration-500 group-hover:scale-105"
              />
            </a>

            <div className="col-span-5 flex flex-col gap-3.5 md:gap-4">
              <a
                href="#cakes"
                aria-label={`Ver ${secondaryCake.name} en el catálogo`}
                className="group relative aspect-square overflow-hidden rounded-2xl border border-stone-200/70 bg-white shadow-[0_10px_30px_rgba(74,51,45,0.08)] transition-transform duration-300 hover:-translate-y-1"
              >
                <Image
                  src={secondaryCake.imageUrl}
                  alt={`${secondaryCake.name} — Claudia Cakes`}
                  fill
                  sizes="(max-width: 1024px) 40vw, 20vw"
                  className="object-contain p-2.5 transition-transform duration-500 group-hover:scale-105"
                />
              </a>

              <a
                href="#cakes"
                aria-label={`Ver ${tertiaryCake.name} en el catálogo`}
                className="group relative aspect-square overflow-hidden rounded-2xl border border-stone-200/70 bg-white shadow-[0_10px_30px_rgba(74,51,45,0.08)] transition-transform duration-300 hover:-translate-y-1"
              >
                <Image
                  src={tertiaryCake.imageUrl}
                  alt={`${tertiaryCake.name} — Claudia Cakes`}
                  fill
                  sizes="(max-width: 1024px) 40vw, 20vw"
                  className="object-contain p-2.5 transition-transform duration-500 group-hover:scale-105"
                />
              </a>
            </div>
          </div>
        )}
      </div>
    </section>
  );
}
