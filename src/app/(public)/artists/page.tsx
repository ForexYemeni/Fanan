import React from 'react';
import { artistSearchFilterSchema } from '@/lib/validators/search';
import { getMarketplaceHomeSnapshot } from '@/server/services/marketplace-preview.service';
import { ArtistDirectoryClient } from '@/components/marketplace/ArtistDirectoryClient';

export const metadata = {
  title: 'استكشاف الفنانين والخدمات الفنية',
};

export default async function ArtistsPage({
  searchParams,
}: {
  searchParams: Promise<Record<string, string | string[] | undefined>>;
}) {
  const rawParams = await searchParams;
  const normalized: Record<string, string | undefined> = {};
  for (const [key, val] of Object.entries(rawParams)) {
    normalized[key] = Array.isArray(val) ? val[0] : val;
  }

  const parsed = artistSearchFilterSchema.safeParse(normalized);
  const initialFilters = parsed.success
    ? parsed.data
    : artistSearchFilterSchema.parse({});

  const snapshot = await getMarketplaceHomeSnapshot();

  return (
    <ArtistDirectoryClient
      initialFilters={initialFilters}
      artists={snapshot.featuredArtists}
    />
  );
}
