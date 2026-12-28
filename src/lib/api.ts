import { DEFAULT_PAGE_SIZE } from '@/lib/constants';
import type { CakePageResponse, CategoryResponse } from '@/types/catalog';

const REVALIDATE_SECONDS = 60;

function getServerApiBaseUrl(): string {
  const raw =
    process.env.API_INTERNAL_BASE_URL ||
    process.env.NEXT_PUBLIC_API_BASE_URL ||
    'http://localhost:8080';
  return raw.replace(/\/+$/, '');
}

function getPublicApiBaseUrl(): string {
  const raw = process.env.NEXT_PUBLIC_API_BASE_URL || 'http://localhost:8080';
  return raw.replace(/\/+$/, '');
}

export interface ApiResult<T> {
  data: T;
  hasError: boolean;
}

export async function fetchCategories(): Promise<ApiResult<CategoryResponse[]>> {
  const url = `${getServerApiBaseUrl()}/api/v1/categories`;

  try {
    const response = await fetch(url, {
      next: { revalidate: REVALIDATE_SECONDS },
      headers: { Accept: 'application/json' },
    });

    if (!response.ok) {
      return { data: [], hasError: true };
    }

    const data = (await response.json()) as CategoryResponse[];
    return { data, hasError: false };
  } catch {
    return { data: [], hasError: true };
  }
}

export interface FetchCakesParams {
  page?: number;
  size?: number;
  categoryIds?: number[];
}

export async function fetchCakes({
  page = 0,
  size = DEFAULT_PAGE_SIZE,
  categoryIds = [],
}: FetchCakesParams = {}): Promise<ApiResult<CakePageResponse>> {
  const emptyPage: CakePageResponse = {
    items: [],
    page,
    size,
    totalElements: 0,
    totalPages: 0,
    hasNext: false,
    hasPrevious: false,
  };

  const searchParams = new URLSearchParams();
  searchParams.set('page', String(Math.max(0, page)));
  searchParams.set('size', String(size));
  for (const id of categoryIds) {
    searchParams.append('categoryIds', String(id));
  }

  const url = `${getServerApiBaseUrl()}/api/v1/cakes?${searchParams.toString()}`;

  try {
    const response = await fetch(url, {
      next: { revalidate: REVALIDATE_SECONDS },
      headers: { Accept: 'application/json' },
    });

    if (!response.ok) {
      return { data: emptyPage, hasError: true };
    }

    const data = (await response.json()) as CakePageResponse;
    return { data, hasError: false };
  } catch {
    return { data: emptyPage, hasError: true };
  }
}

export function trackWhatsappClick(): void {
  const url = `${getPublicApiBaseUrl()}/api/v1/notifications/whatsapp-clicks`;

  try {
    void fetch(url, {
      method: 'POST',
      keepalive: true,
    }).catch(() => {
      // Non-blocking analytics/notification call
    });
  } catch {
    // Ignore client network errors so WhatsApp navigation is never blocked
  }
}
