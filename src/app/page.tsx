import { CakeGrid } from '@/components/CakeGrid';
import { CategoryFilterChips } from '@/components/CategoryFilterChips';
import { FloatingSocialButtons } from '@/components/FloatingSocialButtons';
import { HeroBanner } from '@/components/HeroBanner';
import { Pagination } from '@/components/Pagination';
import { SiteFooter } from '@/components/SiteFooter';
import { SiteHeader } from '@/components/SiteHeader';
import { fetchCakes, fetchCategories } from '@/lib/api';
import { DEFAULT_PAGE_SIZE } from '@/lib/constants';
import { buildBakeryJsonLd } from '@/lib/seo';
import type { CakeResponse } from '@/types/catalog';

interface HomePageProps {
  searchParams: Promise<{
    page?: string | string[];
    category?: string | string[];
  }>;
}

const PREFERRED_HERO_SLUGS = [
  'bautizo-angelito-celeste.webp',
  'corazon-lila-vintage.webp',
  'plim-plim-circo-cupcakes.webp',
];

function selectFeaturedCakes(allCakes: CakeResponse[]): CakeResponse[] {
  const chosen: CakeResponse[] = [];
  for (const slug of PREFERRED_HERO_SLUGS) {
    const match = allCakes.find((cake) => cake.imageUrl.endsWith(`/${slug}`));
    if (match) {
      chosen.push(match);
    }
  }
  for (const cake of allCakes) {
    if (chosen.length >= 3) {
      break;
    }
    if (!chosen.some((existing) => existing.id === cake.id)) {
      chosen.push(cake);
    }
  }
  return chosen.slice(0, 3);
}

function parsePositiveInt(value: string | string[] | undefined, fallback: number): number {
  const raw = Array.isArray(value) ? value[0] : value;
  const parsed = Number.parseInt(raw ?? '', 10);
  return Number.isFinite(parsed) && parsed >= 1 ? parsed : fallback;
}

function parseCategoryIds(value: string | string[] | undefined): number[] {
  if (!value) {
    return [];
  }
  const list = Array.isArray(value) ? value : [value];
  const uniqueIds = new Set<number>();
  for (const raw of list) {
    const parsed = Number.parseInt(raw, 10);
    if (Number.isFinite(parsed) && parsed > 0) {
      uniqueIds.add(parsed);
    }
  }
  return Array.from(uniqueIds);
}

export default async function HomePage({ searchParams }: HomePageProps) {
  const resolvedSearchParams = await searchParams;
  const currentPage = parsePositiveInt(resolvedSearchParams.page, 1);
  const selectedCategoryIds = parseCategoryIds(resolvedSearchParams.category);

  const [categoriesResult, cakesResult, showcaseResult] = await Promise.all([
    fetchCategories(),
    fetchCakes({
      page: currentPage - 1, // API is 0-based, URL is 1-based for SEO & readability
      size: DEFAULT_PAGE_SIZE,
      categoryIds: selectedCategoryIds,
    }),
    fetchCakes({ page: 0, size: 25 }),
  ]);

  const categories = categoriesResult.data;
  const cakePage = cakesResult.data;
  const featuredCakes = selectFeaturedCakes(showcaseResult.data.items);
  const jsonLd = buildBakeryJsonLd(cakePage.items);

  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }}
      />

      <SiteHeader />

      <main className="flex-1">
        <HeroBanner featuredCakes={featuredCakes} totalCakes={showcaseResult.data.totalElements} />

        <section
          id="cakes"
          aria-labelledby="catalog-heading"
          className="scroll-mt-24 py-12 md:py-16"
        >
          <div className="mx-auto mb-8 max-w-2xl px-5 text-center">
            <h2
              id="catalog-heading"
              className="font-serif text-2xl font-normal text-berry md:text-3xl"
            >
              Catálogo de tortas
            </h2>
            {cakePage.totalElements > 0 && (
              <p className="mt-2 text-sm text-muted">
                Mostrando {cakePage.items.length} de {cakePage.totalElements}{' '}
                {cakePage.totalElements === 1 ? 'creación' : 'creaciones'}
              </p>
            )}
          </div>

          <CategoryFilterChips categories={categories} selectedCategoryIds={selectedCategoryIds} />

          <CakeGrid
            cakes={cakePage.items}
            hasError={cakesResult.hasError}
            hasActiveFilters={selectedCategoryIds.length > 0}
          />

          <Pagination
            currentPage={currentPage}
            totalPages={cakePage.totalPages}
            selectedCategoryIds={selectedCategoryIds}
          />
        </section>
      </main>

      <SiteFooter />
      <FloatingSocialButtons />
    </>
  );
}
