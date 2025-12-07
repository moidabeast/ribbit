import { useState, useEffect } from 'react';
import { useParams, useNavigate } from '@tanstack/react-router';
import { Tabs, TabsList, TabsTrigger } from '@/components/ui/tabs';
import { Badge } from '@/components/ui/badge';
import LilyCard from '@/components/LilyCard';
import { useGetLiliesByTag, useGetCanonicalTag, useGetPond } from '@/hooks/useQueries';
import { Skeleton } from '@/components/ui/skeleton';

type SortOption = 'newest' | 'most_viewed' | 'most_replied';

export default function TagPage() {
  const { tag } = useParams({ strict: false }) as { tag: string };
  const navigate = useNavigate();
  const [sortBy, setSortBy] = useState<SortOption>('newest');
  
  const { data: canonicalTag, isLoading: isLoadingCanonical } = useGetCanonicalTag(tag);
  const { data: lilies, isLoading: isLoadingLilies } = useGetLiliesByTag(canonicalTag || tag, sortBy);

  // Get the pond from the first lily with this tag
  const firstLily = lilies && lilies.length > 0 ? lilies[0] : null;
  const { data: pond } = useGetPond(firstLily?.pond || '');

  // Redirect to canonical tag if different
  useEffect(() => {
    if (canonicalTag && canonicalTag !== tag) {
      navigate({ to: '/tag/$tag', params: { tag: canonicalTag }, replace: true });
    }
  }, [canonicalTag, tag, navigate]);

  const isLoading = isLoadingCanonical || isLoadingLilies;

  return (
    <div className="container py-8">
      <div className="max-w-3xl mx-auto">
        <div className="mb-6">
          <div className="flex items-center gap-4 mb-3">
            {pond?.profileImage ? (
              <img
                src={pond.profileImage.getDirectURL()}
                alt={pond.title}
                className="w-20 h-20 rounded-full object-cover border-4 border-primary/20 flex-shrink-0"
              />
            ) : (
              <div className="flex items-center justify-center w-20 h-20 rounded-full bg-primary/10 border-4 border-primary/20 flex-shrink-0">
                <span className="text-3xl">🐸</span>
              </div>
            )}
            <div className="flex-1 min-w-0">
              <h1 className="text-3xl font-bold flex items-center gap-2 mb-1">
                <Badge variant="default" className="text-lg px-3 py-1">
                  #{canonicalTag || tag}
                </Badge>
              </h1>
              <p className="text-sm text-muted-foreground">
                {lilies ? `${lilies.length} ${lilies.length === 1 ? 'lily' : 'lilies'}` : 'Loading...'}
              </p>
            </div>
          </div>
        </div>

        <Tabs value={sortBy} onValueChange={(v) => setSortBy(v as SortOption)} className="mb-6">
          <TabsList className="grid w-full grid-cols-3">
            <TabsTrigger value="newest">Newest</TabsTrigger>
            <TabsTrigger value="most_viewed">Most Viewed</TabsTrigger>
            <TabsTrigger value="most_replied">Most Replied</TabsTrigger>
          </TabsList>
        </Tabs>

        <div className="space-y-4">
          {isLoading ? (
            Array.from({ length: 3 }).map((_, i) => (
              <Skeleton key={i} className="h-48 w-full" />
            ))
          ) : !lilies || lilies.length === 0 ? (
            <div className="text-center py-12">
              <div className="flex items-center justify-center w-16 h-16 rounded-full bg-muted mx-auto mb-4">
                <span className="text-3xl">🐸</span>
              </div>
              <p className="text-muted-foreground text-lg mb-2">No lilies found with this tag</p>
              <p className="text-sm text-muted-foreground">
                Be the first to create a lily with the tag "#{canonicalTag || tag}"
              </p>
            </div>
          ) : (
            lilies.map((lily) => <LilyCard key={lily.id} lily={lily} />)
          )}
        </div>
      </div>
    </div>
  );
}
