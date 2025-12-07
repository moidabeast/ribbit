import { Link } from '@tanstack/react-router';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Badge } from '@/components/ui/badge';
import { Button } from '@/components/ui/button';
import { useGetAllPonds, useGetJoinedPonds } from '@/hooks/useQueries';
import { Skeleton } from '@/components/ui/skeleton';

export default function AllPondsPage() {
  const { data: ponds, isLoading } = useGetAllPonds();
  const { data: joinedPonds, isLoading: isLoadingJoined } = useGetJoinedPonds();

  return (
    <div className="container py-8">
      <div className="max-w-5xl mx-auto">
        <div className="mb-8">
          <h1 className="text-3xl font-bold mb-2">All Ponds</h1>
          <p className="text-muted-foreground">
            Discover and join communities around your interests
          </p>
        </div>

        <div className="mb-6">
          <Button asChild className="hover-darken-light">
            <Link to="/start-pond">Start a Pond</Link>
          </Button>
        </div>

        <div className="grid gap-4 md:grid-cols-2 lg:grid-cols-3">
          {isLoading ? (
            Array.from({ length: 6 }).map((_, i) => (
              <Skeleton key={i} className="h-48 w-full" />
            ))
          ) : ponds && ponds.length === 0 ? (
            <div className="col-span-full text-center py-12">
              <p className="text-muted-foreground">No ponds yet. Be the first to create one!</p>
            </div>
          ) : (
            ponds?.map((pond) => {
              const isMember = joinedPonds?.includes(pond.name) || false;
              
              return (
                <Link key={pond.name} to="/pond/$name" params={{ name: pond.name }}>
                  <Card className="h-full transition-shadow hover:shadow-lg">
                    <CardHeader className="pb-3">
                      <div className="flex items-center gap-3 mb-2">
                        {pond.profileImage && (
                          <img
                            src={pond.profileImage.getDirectURL()}
                            alt={pond.title}
                            className="w-20 h-20 rounded-full object-cover border-2 border-primary/20 flex-shrink-0"
                          />
                        )}
                        <div className="flex-1 min-w-0">
                          <CardTitle className="text-xl line-clamp-2">{pond.title}</CardTitle>
                        </div>
                      </div>
                      {isMember && !isLoadingJoined && (
                        <Badge variant="secondary" className="bg-primary/10 text-primary w-fit">
                          Joined
                        </Badge>
                      )}
                    </CardHeader>
                    <CardContent>
                      <p className="text-sm text-muted-foreground line-clamp-3 mb-3">
                        {pond.description}
                      </p>
                      <div className="flex items-center gap-2 text-xs text-muted-foreground">
                        <span>{Number(pond.memberCount)} members</span>
                      </div>
                    </CardContent>
                  </Card>
                </Link>
              );
            })
          )}
        </div>
      </div>
    </div>
  );
}
