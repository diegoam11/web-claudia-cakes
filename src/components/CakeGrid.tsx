'use client';

import Image from 'next/image';
import { useEffect, useState } from 'react';
import { WhatsappLink } from '@/components/WhatsappLink';
import type { CakeResponse } from '@/types/catalog';

interface CakeGridProps {
  cakes: CakeResponse[];
  hasError: boolean;
  hasActiveFilters: boolean;
}

export function CakeGrid({ cakes, hasError, hasActiveFilters }: CakeGridProps) {
  const [selectedCake, setSelectedCake] = useState<CakeResponse | null>(null);

  useEffect(() => {
    if (!selectedCake) {
      return;
    }

    const handleKeyDown = (event: KeyboardEvent) => {
      if (event.key === 'Escape') {
        setSelectedCake(null);
      }
    };

    document.addEventListener('keydown', handleKeyDown);
    document.body.style.overflow = 'hidden';

    return () => {
      document.removeEventListener('keydown', handleKeyDown);
      document.body.style.overflow = '';
    };
  }, [selectedCake]);

  if (hasError) {
    return (
      <div className="mx-auto max-w-md rounded-2xl border border-stone-200 bg-white px-6 py-12 text-center shadow-sm">
        <p className="font-serif text-lg text-cocoa">
          No pudimos cargar el catálogo en este momento
        </p>
        <p className="mt-2 text-sm text-muted">
          Intenta recargar la página o escríbenos directamente por WhatsApp para enviarte fotos de
          nuestros diseños.
        </p>
        <WhatsappLink className="mt-5 inline-flex items-center gap-2 rounded-full bg-berry px-5 py-2.5 text-sm font-semibold text-white transition-colors hover:bg-berry-dark">
          <span>Escribir por WhatsApp</span>
        </WhatsappLink>
      </div>
    );
  }

  if (cakes.length === 0) {
    return (
      <div className="mx-auto max-w-md rounded-2xl border border-stone-200 bg-white px-6 py-12 text-center shadow-sm">
        <p className="font-serif text-lg text-cocoa">
          {hasActiveFilters
            ? 'No encontramos tortas en estas categorías'
            : 'Pronto compartiremos nuevas creaciones 🎂'}
        </p>
        <p className="mt-2 text-sm text-muted">
          {hasActiveFilters
            ? 'Prueba seleccionando otra categoría o consúltanos por tu diseño personalizado.'
            : 'Mientras tanto, puedes cotizar tu torta personalizada directamente por WhatsApp.'}
        </p>
      </div>
    );
  }

  return (
    <>
      <div className="mx-auto grid max-w-6xl grid-cols-1 gap-6 px-5 sm:grid-cols-2 lg:grid-cols-3 md:px-8">
        {cakes.map((cake, index) => (
          <article
            key={cake.id}
            className="group overflow-hidden rounded-2xl border border-stone-200/70 bg-white shadow-[0_2px_12px_rgba(74,51,45,0.06)] transition-all duration-300 hover:-translate-y-1.5 hover:shadow-[0_14px_30px_rgba(74,51,45,0.12)]"
          >
            <button
              type="button"
              onClick={() => setSelectedCake(cake)}
              aria-label={`Ver detalle de ${cake.name}`}
              className="flex h-full w-full cursor-pointer flex-col text-left focus:outline-none focus-visible:ring-2 focus-visible:ring-berry focus-visible:ring-inset"
            >
              <div className="relative aspect-[4/5] w-full overflow-hidden border-b border-stone-100 bg-white">
                <Image
                  src={cake.imageUrl}
                  alt={`${cake.name} — torta personalizada Claudia Cakes`}
                  fill
                  sizes="(max-width: 640px) 100vw, (max-width: 1024px) 50vw, 33vw"
                  priority={index < 3}
                  className="object-contain p-3 transition-transform duration-500 group-hover:scale-105"
                />
                <span className="pointer-events-none absolute right-3 bottom-3 rounded-full border border-stone-200/80 bg-white/95 px-3 py-1 text-xs font-medium text-cocoa opacity-0 shadow-sm backdrop-blur-sm transition-opacity duration-200 group-hover:opacity-100">
                  Ver detalle
                </span>
              </div>

              <div className="flex min-h-[104px] flex-1 flex-col items-center justify-between gap-2.5 p-5 text-center">
                <h3 className="font-serif text-base font-normal text-cocoa transition-colors group-hover:text-berry md:text-lg">
                  {cake.name}
                </h3>

                {cake.categories.length > 0 && (
                  <div className="flex flex-wrap justify-center gap-1.5">
                    {cake.categories.map((category) => (
                      <span
                        key={category.id}
                        className="rounded-full bg-blush-soft px-2.5 py-0.5 text-xs font-medium text-berry"
                      >
                        {category.displayName}
                      </span>
                    ))}
                  </div>
                )}
              </div>
            </button>
          </article>
        ))}
      </div>

      {selectedCake && (
        <div
          role="dialog"
          aria-modal="true"
          aria-labelledby="cake-modal-title"
          onClick={() => setSelectedCake(null)}
          className="fixed inset-0 z-50 flex items-center justify-center bg-cocoa/60 p-4 backdrop-blur-xs"
        >
          <div
            onClick={(event) => event.stopPropagation()}
            className="relative w-full max-w-lg overflow-hidden rounded-2xl bg-white shadow-2xl"
          >
            <button
              type="button"
              onClick={() => setSelectedCake(null)}
              aria-label="Cerrar detalle"
              className="absolute top-3 right-3 z-10 flex h-9 w-9 cursor-pointer items-center justify-center rounded-full bg-white/90 text-lg font-semibold text-cocoa shadow-sm transition-colors hover:bg-berry hover:text-white"
            >
              ×
            </button>

            <div className="relative h-[min(60vh,460px)] w-full border-b border-stone-100 bg-white">
              <Image
                src={selectedCake.imageUrl}
                alt={`${selectedCake.name} — torta personalizada Claudia Cakes`}
                fill
                sizes="(max-width: 640px) 100vw, 512px"
                className="object-contain p-4"
              />
            </div>

            <div className="p-6 text-center">
              <h3 id="cake-modal-title" className="font-serif text-xl font-normal text-cocoa">
                {selectedCake.name}
              </h3>

              {selectedCake.categories.length > 0 && (
                <div className="mt-3 flex flex-wrap justify-center gap-2">
                  {selectedCake.categories.map((category) => (
                    <span
                      key={category.id}
                      className="rounded-full bg-blush-soft px-3 py-1 text-xs font-medium text-berry"
                    >
                      {category.displayName}
                    </span>
                  ))}
                </div>
              )}

              <div className="mt-6 flex flex-col gap-2.5 sm:flex-row sm:justify-center">
                <WhatsappLink
                  cakeName={selectedCake.name}
                  ariaLabel={`Consultar por ${selectedCake.name} en WhatsApp`}
                  className="inline-flex items-center justify-center gap-2 rounded-full bg-[#25D366] px-6 py-3 text-sm font-semibold text-white shadow-sm transition-all duration-200 hover:-translate-y-0.5 hover:bg-[#1ebe5d] hover:shadow-md"
                >
                  <Image
                    src="/images/whatsapp.svg"
                    alt=""
                    width={18}
                    height={18}
                    className="h-4 w-4 brightness-0 invert"
                  />
                  <span>Consultar por esta torta</span>
                </WhatsappLink>
              </div>
            </div>
          </div>
        </div>
      )}
    </>
  );
}
