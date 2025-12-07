import { useState } from 'react';
import { useSearch } from '@tanstack/react-router';
import { Tabs, TabsList, TabsTrigger } from '@/components/ui/tabs';
import LilyCard from '@/components/LilyCard';
import { useGetAllLilies, useSearchLilies } from '@/hooks/useQueries';
import { Skeleton } from '@/components/ui/skeleton';

type SortOption = 'trending' | 'new';

export default function HomePage() {
  const search = useSearch({ strict: false }) as { q?: string };
  const [sortBy, setSortBy] = useState<SortOption>('trending');
  
  const { data: allLilies, isLoading: isLoadingAll } = useGetAllLilies();
  const { data: searchResults, isLoading: isSearching } = useSearchLilies(search.q || '');

  const lilies = search.q ? searchResults : allLilies;
  const isLoading = search.q ? isSearching : isLoadingAll;

  const sortedLilies = lilies ? [...lilies].sort((a, b) => {
    if (sortBy === 'new') {
      return Number(b.timestamp) - Number(a.timestamp);
    } else {
      // Trending: based on recency only (since float/sink removed)
      return Number(b.timestamp) - Number(a.timestamp);
    }
  }) : [];

  return (
    <div className="container py-8">
      <div className="max-w-3xl mx-auto">
        <div className="mb-6">
          <h1 className="text-3xl font-bold mb-2">
            {search.q ? `Search results for "${search.q}"` : 'Trending Lilies'}
          </h1>
          <p className="text-muted-foreground">
            {search.q ? 'Lilies matching your search' : 'Discover the most active discussions across all ponds'}
          </p>
        </div>

        <Tabs value={sortBy} onValueChange={(v) => setSortBy(v as SortOption)} className="mb-6">
          <TabsList>
            <TabsTrigger value="trending">Trending</TabsTrigger>
            <TabsTrigger value="new">New</TabsTrigger>
          </TabsList>
        </Tabs>

        <div className="space-y-4">
          {isLoading ? (
            Array.from({ length: 3 }).map((_, i) => (
              <Skeleton key={i} className="h-48 w-full" />
            ))
          ) : sortedLilies.length === 0 ? (
            <div className="text-center py-12">
              <p className="text-muted-foreground">
                {search.q ? 'No lilies found matching your search.' : 'No lilies yet. Be the first to create one!'}
              </p>
            </div>
          ) : (
            sortedLilies.map((lily) => <LilyCard key={lily.id} lily={lily} />)
          )}
        </div>
      </div>
    </div>
  );
}
