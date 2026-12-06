import { z } from 'zod';
import { DEFAULT_CURRENCY_CODE } from '@/lib/currency';

export const artistSearchFilterSchema = z.object({
  q: z.string().trim().max(120).optional().default(''),
  category: z.string().trim().max(64).optional().default(''),
  city: z.string().trim().max(64).optional().default(''),
  date: z
    .string()
    .trim()
    .regex(/^(\d{4}-\d{2}-\d{2})?$/, 'صيغة التاريخ يجب أن تكون YYYY-MM-DD')
    .optional()
    .default(''),
  currency: z.string().trim().max(8).optional().default(DEFAULT_CURRENCY_CODE),
  minPrice: z.coerce.number().min(0).optional(),
  maxPrice: z.coerce.number().min(0).optional(),
  minRating: z.coerce.number().min(0).max(5).optional(),
  durationHours: z.coerce.number().min(1).max(24).optional(),
  availableOnly: z
    .union([z.boolean(), z.enum(['true', 'false'])])
    .transform((v) => v === true || v === 'true')
    .optional()
    .default(false),
  sortBy: z
    .enum(['featured', 'most_requested', 'nearest_available', 'newest', 'price_asc', 'rating_desc'])
    .optional()
    .default('featured'),
});

export type ArtistSearchFilters = z.infer<typeof artistSearchFilterSchema>;

export function buildArtistSearchQueryString(
  filters: Partial<ArtistSearchFilters>
): string {
  const params = new URLSearchParams();

  if (filters.q?.trim()) params.set('q', filters.q.trim());
  if (filters.category?.trim()) params.set('category', filters.category.trim());
  if (filters.city?.trim()) params.set('city', filters.city.trim());
  if (filters.date?.trim()) params.set('date', filters.date.trim());
  if (filters.currency && filters.currency !== DEFAULT_CURRENCY_CODE) {
    params.set('currency', filters.currency);
  }
  if (typeof filters.minPrice === 'number' && filters.minPrice > 0) {
    params.set('minPrice', String(filters.minPrice));
  }
  if (typeof filters.maxPrice === 'number' && filters.maxPrice > 0) {
    params.set('maxPrice', String(filters.maxPrice));
  }
  if (typeof filters.minRating === 'number' && filters.minRating > 0) {
    params.set('minRating', String(filters.minRating));
  }
  if (typeof filters.durationHours === 'number' && filters.durationHours > 0) {
    params.set('durationHours', String(filters.durationHours));
  }
  if (filters.availableOnly) {
    params.set('availableOnly', 'true');
  }
  if (filters.sortBy && filters.sortBy !== 'featured') {
    params.set('sortBy', filters.sortBy);
  }

  const serialized = params.toString();
  return serialized ? `?${serialized}` : '';
}
