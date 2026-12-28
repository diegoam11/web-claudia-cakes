import type { MetadataRoute } from 'next';
import { fetchCakes } from '@/lib/api';
import { getSiteUrl } from '@/lib/constants';

export default async function sitemap(): Promise<MetadataRoute.Sitemap> {
  const siteUrl = getSiteUrl();
  const { data } = await fetchCakes({ page: 0, size: 1 });

  const latestPublished = data.items[0]?.publishedAt
    ? new Date(data.items[0].publishedAt)
    : new Date();

  return [
    {
      url: siteUrl,
      lastModified: latestPublished,
      changeFrequency: 'weekly',
      priority: 1,
    },
  ];
}
