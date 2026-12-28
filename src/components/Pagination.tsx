import Link from 'next/link';

interface PaginationProps {
  currentPage: number; // 1-based for display & URLs
  totalPages: number;
  selectedCategoryIds: number[];
}

function buildPageHref(page: number, categoryIds: number[]): string {
  const params = new URLSearchParams();
  if (page > 1) {
    params.set('page', String(page));
  }
  for (const id of categoryIds) {
    params.append('category', String(id));
  }
  const query = params.toString();
  return query ? `/?${query}#cakes` : '/#cakes';
}

export function Pagination({ currentPage, totalPages, selectedCategoryIds }: PaginationProps) {
  if (totalPages <= 1) {
    return null;
  }

  const pages: Array<number | 'ellipsis-left' | 'ellipsis-right'> = [];
  for (let num = 1; num <= totalPages; num += 1) {
    if (num === 1 || num === totalPages || (num >= currentPage - 2 && num <= currentPage + 2)) {
      pages.push(num);
    } else if (num === currentPage - 3) {
      pages.push('ellipsis-left');
    } else if (num === currentPage + 3) {
      pages.push('ellipsis-right');
    }
  }

  const baseButton =
    'inline-flex h-10 min-w-10 items-center justify-center rounded-xl border px-3 text-sm font-medium transition-all duration-200 md:h-11 md:min-w-11 md:px-4';

  return (
    <nav
      aria-label="Paginación del catálogo"
      className="mt-10 flex flex-wrap items-center justify-center gap-2 px-5 md:gap-2.5"
    >
      {currentPage > 1 && (
        <>
          <Link
            href={buildPageHref(1, selectedCategoryIds)}
            aria-label="Primera página"
            title="Primera"
            className={`${baseButton} border-stone-200 bg-white text-ink shadow-xs hover:-translate-y-0.5 hover:border-blush hover:text-berry`}
          >
            &laquo;
          </Link>
          <Link
            href={buildPageHref(currentPage - 1, selectedCategoryIds)}
            aria-label="Página anterior"
            title="Anterior"
            className={`${baseButton} border-stone-200 bg-white text-ink shadow-xs hover:-translate-y-0.5 hover:border-blush hover:text-berry`}
          >
            &lsaquo;
          </Link>
        </>
      )}

      {pages.map((item) => {
        if (typeof item !== 'number') {
          return (
            <span key={item} aria-hidden="true" className="px-1 text-sm text-muted">
              …
            </span>
          );
        }

        const isCurrent = item === currentPage;
        if (isCurrent) {
          return (
            <span
              key={item}
              aria-current="page"
              className={`${baseButton} border-berry bg-berry text-white shadow-sm`}
            >
              {item}
            </span>
          );
        }

        return (
          <Link
            key={item}
            href={buildPageHref(item, selectedCategoryIds)}
            className={`${baseButton} border-stone-200 bg-white text-ink shadow-xs hover:-translate-y-0.5 hover:border-blush hover:text-berry`}
          >
            {item}
          </Link>
        );
      })}

      {currentPage < totalPages && (
        <>
          <Link
            href={buildPageHref(currentPage + 1, selectedCategoryIds)}
            aria-label="Página siguiente"
            title="Siguiente"
            className={`${baseButton} border-stone-200 bg-white text-ink shadow-xs hover:-translate-y-0.5 hover:border-blush hover:text-berry`}
          >
            &rsaquo;
          </Link>
          <Link
            href={buildPageHref(totalPages, selectedCategoryIds)}
            aria-label="Última página"
            title="Última"
            className={`${baseButton} border-stone-200 bg-white text-ink shadow-xs hover:-translate-y-0.5 hover:border-blush hover:text-berry`}
          >
            &raquo;
          </Link>
        </>
      )}
    </nav>
  );
}
