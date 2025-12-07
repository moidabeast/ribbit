import { useParams, Link } from '@tanstack/react-router';
import { useEffect, useState } from 'react';
import { Card, CardContent, CardHeader } from '@/components/ui/card';
import { Badge } from '@/components/ui/badge';
import { Avatar, AvatarFallback } from '@/components/ui/avatar';
import { Button } from '@/components/ui/button';
import { Textarea } from '@/components/ui/textarea';
import { MessageCircle, ExternalLink, Eye, X } from 'lucide-react';
import { formatDistanceToNow } from 'date-fns';
import { useGetLily, useGetRibbits, useCreateRibbit, useIncrementViewCount, useGetRibbitCount, useGetViewCount, useGetLilyReactionCounts, useAddLilyReaction, useGetUserLilyReaction, useGetPond } from '@/hooks/useQueries';
import { LilyReactionType } from '@/backend';
import { Skeleton } from '@/components/ui/skeleton';
import RibbitItem from '@/components/RibbitItem';
import { getUsername, getUserId } from '@/lib/user';
import { formatNumber } from '@/lib/formatNumber';

export default function LilyPage() {
  const { id } = useParams({ strict: false }) as { id: string };
  const [ribbitContent, setRibbitContent] = useState('');
  const [lightboxOpen, setLightboxOpen] = useState(false);
  const [imageAspectRatio, setImageAspectRatio] = useState<number | null>(null);

  const { data: lily, isLoading: lilyLoading } = useGetLily(id);
  const { data: ribbits, isLoading: ribbitsLoading } = useGetRibbits(id);
  const { data: ribbitCount = 0 } = useGetRibbitCount(id);
  const { data: viewCount = 0 } = useGetViewCount(id);
  const { data: reactionCounts } = useGetLilyReactionCounts(id);
  const { data: pond } = useGetPond(lily?.pond || '');
  const { mutate: createRibbit, isPending: isCreatingRibbit } = useCreateRibbit();
  const { mutate: incrementViewCount } = useIncrementViewCount();
  const { mutate: addReaction, isPending: isReacting } = useAddLilyReaction();

  const userId = getUserId();
  const userReaction = useGetUserLilyReaction(id, userId);

  useEffect(() => {
    if (id) {
      incrementViewCount(id);
    }
  }, [id, incrementViewCount]);

  useEffect(() => {
    if (lily?.image) {
      const img = new Image();
      img.onload = () => {
        setImageAspectRatio(img.width / img.height);
      };
      img.src = lily.image.getDirectURL();
    }
  }, [lily?.image]);

  const handleSubmitRibbit = () => {
    if (!ribbitContent.trim() || !lily) return;

    createRibbit(
      {
        postId: lily.id,
        content: ribbitContent,
        username: getUsername(),
      },
      {
        onSuccess: () => {
          setRibbitContent('');
        },
      }
    );
  };

  const handleReaction = (reaction: LilyReactionType) => {
    if (isReacting || !lily) return;
    
    // If user already has this reaction, remove it (toggle off)
    if (userReaction === reaction) {
      return;
    }
    
    addReaction({
      postId: lily.id,
      userId: BigInt(userId),
      reaction,
    });
  };

  if (lilyLoading) {
    return (
      <div className="container py-8">
        <div className="max-w-3xl mx-auto space-y-4">
          <Skeleton className="h-64 w-full" />
          <Skeleton className="h-32 w-full" />
        </div>
      </div>
    );
  }

  if (!lily) {
    return (
      <div className="container py-8">
        <div className="max-w-3xl mx-auto text-center">
          <p className="text-muted-foreground">Lily not found</p>
        </div>
      </div>
    );
  }

  const timestamp = new Date(Number(lily.timestamp) / 1000000);
  const shouldShowBlurredBackdrop = imageAspectRatio !== null && imageAspectRatio !== 4/3;
  const likeCount = reactionCounts ? Number(reactionCounts.likes) : 0;
  const dislikeCount = reactionCounts ? Number(reactionCounts.dislikes) : 0;

  return (
    <div className="container py-8">
      <div className="max-w-3xl mx-auto">
        <Card className="overflow-hidden mb-6">
          <CardHeader className="pb-3">
            <div className="flex items-start gap-3">
              <Avatar className="h-10 w-10 bg-primary/10">
                <AvatarFallback className="text-lg">🐸</AvatarFallback>
              </Avatar>
              <div className="flex-1 min-w-0">
                <div className="flex flex-wrap items-center gap-2 text-sm mb-1">
                  <Link to="/pond/$name" params={{ name: lily.pond }} className="hover:text-primary">
                    <Badge variant="secondary" className="font-normal">
                      {lily.pond}
                    </Badge>
                  </Link>
                  <span className="text-muted-foreground">•</span>
                  <span className="font-medium text-foreground">{lily.username}</span>
                  <span className="text-muted-foreground">•</span>
                  <span className="text-muted-foreground">{formatDistanceToNow(timestamp, { addSuffix: true })}</span>
                </div>
                <h1 className="text-2xl font-bold mb-2">
                  {lily.title}
                  {lily.tag && (
                    <>
                      {' '}
                      <Link to="/tag/$tag" params={{ tag: lily.tag }}>
                        <Badge variant="default" className="text-xs hover:bg-primary/80 transition-colors cursor-pointer ml-2">
                          #{lily.tag}
                        </Badge>
                      </Link>
                    </>
                  )}
                </h1>
                <div className="flex items-center gap-4 text-sm text-muted-foreground">
                  <div className="flex items-center gap-1">
                    <Eye className="h-4 w-4" />
                    <span>{formatNumber(viewCount)}</span>
                  </div>
                  <div className="flex items-center gap-1">
                    <MessageCircle className="h-4 w-4" />
                    <span>{formatNumber(ribbitCount)}</span>
                  </div>
                </div>
              </div>
            </div>
          </CardHeader>

          {lily.image && (
            <div className="px-6 mb-4">
              {shouldShowBlurredBackdrop ? (
                <div 
                  className="relative w-full aspect-[4/3] rounded-lg overflow-hidden cursor-pointer"
                  onClick={() => setLightboxOpen(true)}
                >
                  <div
                    className="absolute inset-0 bg-cover bg-center"
                    style={{
                      backgroundImage: `url(${lily.image.getDirectURL()})`,
                      filter: 'blur(30px)',
                      transform: 'scale(1.1)',
                    }}
                  />
                  <div className="relative flex items-center justify-center w-full h-full">
                    <img
                      src={lily.image.getDirectURL()}
                      alt={lily.title}
                      className="max-h-full max-w-full object-contain"
                    />
                  </div>
                </div>
              ) : (
                <div 
                  className="w-full aspect-[4/3] rounded-lg overflow-hidden cursor-pointer"
                  onClick={() => setLightboxOpen(true)}
                >
                  <img
                    src={lily.image.getDirectURL()}
                    alt={lily.title}
                    className="w-full h-full object-cover"
                  />
                </div>
              )}
            </div>
          )}

          <CardContent className="pb-4">
            {lily.content && (
              <p className="text-foreground/90 mb-4 whitespace-pre-wrap">{lily.content}</p>
            )}
            {lily.link && (
              <a
                href={lily.link}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-1 text-sm text-primary hover:underline mb-4"
              >
                <ExternalLink className="h-3 w-3" />
                {lily.link}
              </a>
            )}

            <div className="flex items-center gap-2 pt-2 border-t">
              <Button
                variant="ghost"
                size="sm"
                className={`h-8 px-2 gap-1 transition-all hover:bg-primary/10 ${
                  userReaction === LilyReactionType.like ? 'bg-primary/20 text-primary' : 'text-muted-foreground'
                }`}
                onClick={() => handleReaction(LilyReactionType.like)}
                disabled={isReacting}
              >
                <span className="text-base">🪷</span>
                <span className="text-sm">{formatNumber(likeCount)}</span>
              </Button>
              <Button
                variant="ghost"
                size="sm"
                className={`h-8 px-2 gap-1 transition-all hover:bg-primary/10 ${
                  userReaction === LilyReactionType.dislike ? 'bg-primary/20 text-primary' : 'text-muted-foreground'
                }`}
                onClick={() => handleReaction(LilyReactionType.dislike)}
                disabled={isReacting}
              >
                <span className="text-base">💧</span>
                <span className="text-sm">{formatNumber(dislikeCount)}</span>
              </Button>
            </div>
          </CardContent>
        </Card>

        {/* Lightbox Modal */}
        {lightboxOpen && lily.image && (
          <div
            className="fixed inset-0 z-50 bg-black/90 flex items-center justify-center p-4"
            onClick={() => setLightboxOpen(false)}
          >
            <button
              className="absolute top-4 right-4 text-white hover:text-gray-300 transition-colors"
              onClick={() => setLightboxOpen(false)}
            >
              <X className="h-8 w-8" />
            </button>
            <img
              src={lily.image.getDirectURL()}
              alt={lily.title}
              className="max-h-full max-w-full object-contain"
              onClick={(e) => e.stopPropagation()}
            />
          </div>
        )}

        <div className="mb-6">
          <h2 className="text-xl font-semibold mb-4">Ribbits ({formatNumber(ribbitCount)})</h2>
          <Card className="p-4">
            <Textarea
              placeholder="Share your thoughts..."
              value={ribbitContent}
              onChange={(e) => setRibbitContent(e.target.value)}
              className="mb-3 min-h-[100px]"
            />
            <Button
              onClick={handleSubmitRibbit}
              disabled={!ribbitContent.trim() || isCreatingRibbit}
            >
              {isCreatingRibbit ? 'Posting...' : 'Post Ribbit'}
            </Button>
          </Card>
        </div>

        <div className="space-y-4">
          {ribbitsLoading ? (
            Array.from({ length: 3 }).map((_, i) => (
              <Skeleton key={i} className="h-24 w-full" />
            ))
          ) : ribbits && ribbits.length > 0 ? (
            ribbits.map((ribbit) => (
              <RibbitItem key={ribbit.id} ribbit={ribbit} postId={lily.id} />
            ))
          ) : (
            <div className="text-center py-8 text-muted-foreground">
              <p>No ribbits yet. Be the first to share your thoughts!</p>
            </div>
          )}
        </div>
      </div>
    </div>
  );
}
