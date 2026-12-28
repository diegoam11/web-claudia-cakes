export interface CategoryResponse {
  id: number;
  name: string;
  displayName: string;
}

export interface CakeResponse {
  id: number;
  name: string;
  imageUrl: string;
  publishedAt: string | null;
  displayOrder: number | null;
  categories: CategoryResponse[];
}

export interface CakePageResponse {
  items: CakeResponse[];
  page: number;
  size: number;
  totalElements: number;
  totalPages: number;
  hasNext: boolean;
  hasPrevious: boolean;
}
