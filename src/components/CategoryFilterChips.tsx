'use client';

import { useRouter } from 'next/navigation';
import { useTransition } from 'react';
import type { CategoryResponse } from '@/types/catalog';

interface CategoryFilterChipsProps {
  categories: CategoryResponse[];
  selectedCategoryIds: number[];
}

export function CategoryFilterChips({ categories, selectedCategoryIds }: CategoryFilterChipsProps) {
  const router = useRouter();
  const [isPending, startTransition] = useTransition();

  if (categories.length === 0) {
    return null;
  }

  const navigateWithCategories = (nextIds: number[]) => {
    const params = new URLSearchParams();
    for (const id of nextIds) {
      params.append('category', String(id));
    }
    const query = params.toString();
    const target = query ? `/?${query}#cakes` : '/#cakes';

    startTransition(() => {
      router.push(target, { scroll: false });
    });
  };

  const toggleCategory = (id: number) => {
    const isSelected = selectedCategoryIds.includes(id);
    const nextIds = isSelected
      ? selectedCategoryIds.filter((item) => item !== id)
      : [...selectedCategoryIds, id];
    navigateWithCategories(nextIds);
  };

  const allSelected = selectedCategoryIds.length === 0;

  return (
    <div
      role="group"
      aria-label="Filtrar tortas por categoría"
      aria-busy={isPending}
      className="mx-auto mb-8 flex max-w-5xl flex-wrap items-center justify-center gap-2.5 px-5 md:gap-3"
    >
      <button
        type="button"
        aria-pressed={allSelected}
        onClick={() => navigateWithCategories([])}
        className={`cursor-pointer rounded-full border px-4 py-2 text-sm font-medium transition-all duration-200 md:px-5 md:py-2.5 ${
          allSelected
            ? 'border-berry bg-berry text-white shadow-sm'
            : 'border-stone-200 bg-white text-ink shadow-[0_2px_10px_rgba(0,0,0,0.04)] hover:-translate-y-0.5 hover:border-blush hover:text-berry'
        }`}
      >
        Todas ✨
      </button>

      {categories.map((category) => {
        const isActive = selectedCategoryIds.includes(category.id);
        return (
          <button
            key={category.id}
            type="button"
            aria-pressed={isActive}
            onClick={() => toggleCategory(category.id)}
            className={`cursor-pointer rounded-full border px-4 py-2 text-sm font-medium transition-all duration-200 md:px-5 md:py-2.5 ${
              isActive
                ? 'border-berry bg-berry text-white shadow-sm hover:bg-berry-dark'
                : 'border-stone-200 bg-white text-ink shadow-[0_2px_10px_rgba(0,0,0,0.04)] hover:-translate-y-0.5 hover:border-blush hover:text-berry'
            }`}
          >
            {category.displayName}
          </button>
        );
      })}
    </div>
  );
}
