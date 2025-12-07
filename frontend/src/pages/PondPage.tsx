import { useState } from 'react';
import { useParams, Link, useNavigate } from '@tanstack/react-router';
import { Tabs, TabsList, TabsTrigger } from '@/components/ui/tabs';
import { Button } from '@/components/ui/button';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import LilyCard from '@/components/LilyCard';
import { useGetPond, useGetAllLilies, useGetJoinedPonds, useJoinPond, useLeavePond } from '@/hooks/useQueries';
import { Skeleton } from '@/components/ui/skeleton';
import { toast } from 'sonner';

type SortOption = 'new';

export default function PondPage() {
  const { name } = useParams({ strict: false }) as { name: string };
  const navigate = useNavigate();
  const [sortBy, setSortBy] = useState<SortOption>('new');

  const { data: pond, isLoading: isLoadingPond } = useGetPond(name);
  const { data: allLilies, isLoading: isLoadingLilies } = useGetAllLilies();
  const { data: joinedPonds, isLoading: isLoadingJoined } = useGetJoinedPonds();
  
  const joinPondMutation = useJoinPond();
  const leavePondMutation = useLeavePond();

  const pondLilies = allLilies?.filter((lily) => lily.pond === name) || [];

  const sortedLilies = [...pondLilies].sort((a, b) => {
    return Number(b.timestamp) - Number(a.timestamp);
  });

  const isMember = joinedPonds?.includes(name) || false;
  const isProcessing = joinPondMutation.isPending || leavePondMutation.isPending;

  const handleJoinPond = async () => {
    try {
      await joinPondMutation.mutateAsync(name);
      toast.success('Successfully joined the pond!');
    } catch (error: any) {
      toast.error(error.message || 'Failed to join pond');
    }
  };

  const handleLeavePond = async () => {
    try {
      await leavePondMutation.mutateAsync(name);
      toast.success('Successfully left the pond');
    } catch (error: any) {
      toast.error(error.message || 'Failed to leave pond');
    }
  };

  if (isLoadingPond) {
    return (
      <div className="container py-8">
        <div className="max-w-3xl mx-auto">
          <Skeleton className="h-32 w-full mb-6" />
          <Skeleton className="h-48 w-full" />
        </div>
      </div>
    );
  }

  if (!pond) {
    return (
      <div className="container py-8">
        <div className="max-w-3xl mx-auto text-center">
          <h1 className="text-2xl font-bold mb-4">Pond not found</h1>
          <p className="text-muted-foreground mb-6">This pond doesn't exist yet.</p>
          <Button asChild>
            <Link to="/">Back to Home</Link>
          </Button>
        </div>
      </div>
    );
  }

  return (
    <div className="container py-8">
      <div className="max-w-3xl mx-auto">
        <Card className="mb-6 bg-gradient-to-br from-primary/5 to-primary/10 border-primary/20">
          <CardHeader>
            <div className="flex items-center gap-4">
              {pond.profileImage && (
                <img
                  src={pond.profileImage.getDirectURL()}
                  alt={pond.title}
                  className="w-20 h-20 rounded-full object-cover border-4 border-primary/20 flex-shrink-0"
                />
              )}
              <div className="flex-1 min-w-0">
                <CardTitle className="text-3xl mb-2">{pond.title}</CardTitle>
                <p className="text-sm text-muted-foreground line-clamp-2">
                  {pond.description}
                </p>
              </div>
            </div>
          </CardHeader>
          <CardContent>
            <div className="flex items-center gap-4 flex-wrap">
              <Button asChild>
                <Link to="/create-lily" search={{ pond: name }}>
                  Create Lily
                </Link>
              </Button>
              
              {isLoadingJoined ? (
                <Skeleton className="h-10 w-24" />
              ) : isMember ? (
                <Button 
                  variant="outline" 
                  onClick={handleLeavePond}
                  disabled={isProcessing}
                >
                  {leavePondMutation.isPending ? 'Leaving...' : 'Leave Pond'}
                </Button>
              ) : (
                <Button 
                  variant="secondary" 
                  onClick={handleJoinPond}
                  disabled={isProcessing}
                >
                  {joinPondMutation.isPending ? 'Joining...' : 'Join Pond'}
                </Button>
              )}
            </div>
          </CardContent>
        </Card>

        {/* Navigation Tabs */}
        <div className="mb-6 border-b border-border">
          <div className="flex gap-6">
            <button
              onClick={() => navigate({ to: '/pond/$name', params: { name } })}
              className="pb-3 px-1 border-b-2 border-primary font-medium text-primary"
            >
              Feed
            </button>
            <button
              onClick={() => navigate({ to: '/pond/$name/about', params: { name } })}
              className="pb-3 px-1 border-b-2 border-transparent font-medium text-muted-foreground hover:text-foreground hover:border-border transition-colors"
            >
              About
            </button>
          </div>
        </div>

        <Tabs value={sortBy} onValueChange={(v) => setSortBy(v as SortOption)} className="mb-6">
          <TabsList>
            <TabsTrigger value="new">New</TabsTrigger>
          </TabsList>
        </Tabs>

        <div className="space-y-4">
          {isLoadingLilies ? (
            Array.from({ length: 3 }).map((_, i) => (
              <Skeleton key={i} className="h-48 w-full" />
            ))
          ) : sortedLilies.length === 0 ? (
            <div className="text-center py-12">
              <p className="text-muted-foreground">No lilies in this pond yet. Be the first to create one!</p>
            </div>
          ) : (
            sortedLilies.map((lily) => <LilyCard key={lily.id} lily={lily} showUserAvatar={true} hideTags={true} />)
          )}
        </div>
      </div>
    </div>
  );
}
