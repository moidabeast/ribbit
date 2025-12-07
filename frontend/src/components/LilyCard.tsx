import { Link } from '@tanstack/react-router';
import { MessageCircle, ExternalLink, Eye } from 'lucide-react';
import { Card, CardContent, CardFooter, CardHeader } from '@/components/ui/card';
import { Badge } from '@/components/ui/badge';
import { Avatar, AvatarFallback } from '@/components/ui/avatar';
import { Button } from '@/components/ui/button';
import type { Post } from '@/backend';
import { LilyReactionType } from '@/backend';
import { formatDistanceToNow } from 'date-fns';
import { useState, useEffect } from 'react';
import { useGetRibbitCount, useGetViewCount, useGetLilyReactionCounts, useAddLilyReaction, useGetUserLilyReaction, useGetPond, useGetUserAvatarByUsername } from '@/hooks/useQueries';
import { formatNumber } from '@/lib/formatNumber';
import { getUserId } from '@/lib/user';

interface LilyCardProps {
  lily: Post;
  showUserAvatar?: boolean;
  hideTags?: boolean;
}

export default function LilyCard({ lily, showUserAvatar = false, hideTags = false }: LilyCardProps) {
  const [imageAspectRatio, setImageAspectRatio] = useState<number | null>(null);
  const { data: ribbitCount = 0 } = useGetRibbitCount(lily.id);
  const { data: viewCount = 0 } = useGetViewCount(lily.id);
  const { data: reactionCounts } = useGetLilyReactionCounts(lily.id);
  const { mutate: addReaction, isPending: isReacting } = useAddLilyReaction();
  const { data: pond } = useGetPond(lily.pond);
  
  // Fetch user avatar by username when showUserAvatar is true
  const { data: userAvatar } = useGetUserAvatarByUsername(showUserAvatar ? lily.username : '');
  
  const userId = getUserId();
  const userReaction = useGetUserLilyReaction(lily.id, userId);

  const timestamp = new Date(Number(lily.timestamp) / 1000000);

  useEffect(() => {
    if (lily.image) {
      const img = new Image();
      img.onload = () => {
        setImageAspectRatio(img.width / img.height);
      };
      img.src = lily.image.getDirectURL();
    }
  }, [lily.image]);

  const shouldShowBlurredBackdrop = imageAspectRatio !== null && imageAspectRatio !== 4/3;

  const handleReaction = (reaction: LilyReactionType) => {
    if (isReacting) return;
    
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

  const likeCount = reactionCounts ? Number(reactionCounts.likes) : 0;
  const dislikeCount = reactionCounts ? Number(reactionCounts.dislikes) : 0;

  // Determine which avatar to show
  const avatarUrl = showUserAvatar 
    ? userAvatar?.getDirectURL() 
    : pond?.profileImage?.getDirectURL();

  return (
    <Card className="overflow-hidden transition-shadow hover:shadow-md">
      <CardHeader className="pb-3">
        <div className="flex items-start gap-3">
          <Avatar className="h-10 w-10 bg-primary/10">
            {avatarUrl ? (
              <img
                src={avatarUrl}
                alt={showUserAvatar ? lily.username : (pond?.title || '')}
                className="w-full h-full object-cover"
              />
            ) : (
              <AvatarFallback className="text-lg">🐸</AvatarFallback>
            )}
          </Avatar>
          <div className="flex-1 min-w-0">
            <div className="flex flex-wrap items-center gap-2 text-sm mb-1">
              {!hideTags && (
                <>
                  <Link to="/pond/$name" params={{ name: lily.pond }} className="hover:text-primary">
                    <Badge variant="secondary" className="font-normal">
                      {lily.pond}
                    </Badge>
                  </Link>
                  <span className="text-muted-foreground">•</span>
                </>
              )}
              <span className="font-medium text-foreground">{lily.username}</span>
              <span className="text-muted-foreground">•</span>
              <span className="text-muted-foreground">{formatDistanceToNow(timestamp, { addSuffix: true })}</span>
            </div>
            <Link to="/lily/$id" params={{ id: lily.id }} className="group">
              <h3 className="text-lg font-semibold leading-tight group-hover:text-primary transition-colors mb-2">
                {lily.title}
                {lily.tag && (
                  <>
                    {' '}
                    <Link 
                      to="/tag/$tag" 
                      params={{ tag: lily.tag }}
                      className="inline-flex items-center"
                      onClick={(e) => e.stopPropagation()}
                    >
                      <Badge 
                        variant="default" 
                        className="text-xs bg-accent hover:bg-accent/80 transition-colors cursor-pointer ml-1"
                      >
                        #{lily.tag}
                      </Badge>
                    </Link>
                  </>
                )}
              </h3>
            </Link>
          </div>
        </div>
      </CardHeader>

      {lily.image && (
        <div className="px-6">
          {shouldShowBlurredBackdrop ? (
            <div className="relative w-full aspect-[4/3] rounded-lg overflow-hidden">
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
                  loading="lazy"
                />
              </div>
            </div>
          ) : (
            <div className="w-full aspect-[4/3] rounded-lg overflow-hidden">
              <img
                src={lily.image.getDirectURL()}
                alt={lily.title}
                className="w-full h-full object-cover"
                loading="lazy"
              />
            </div>
          )}
        </div>
      )}

      <CardContent className="pb-3 pt-3">
        {lily.content && (
          <p className="text-sm text-foreground/90 line-clamp-3">{lily.content}</p>
        )}
        {lily.link && (
          <a
            href={lily.link}
            target="_blank"
            rel="noopener noreferrer"
            className="mt-2 inline-flex items-center gap-1 text-sm text-primary hover:underline"
          >
            <ExternalLink className="h-3 w-3" />
            {new URL(lily.link).hostname}
          </a>
        )}
      </CardContent>

      <CardFooter className="flex items-center gap-2 pt-0 pb-4">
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
        
        <div className="flex items-center gap-3 ml-2 text-sm text-muted-foreground">
          <div className="flex items-center gap-1">
            <Eye className="h-4 w-4" />
            <span>{formatNumber(viewCount)}</span>
          </div>
          <Link to="/lily/$id" params={{ id: lily.id }} className="flex items-center gap-1 hover:text-foreground transition-colors">
            <MessageCircle className="h-4 w-4" />
            <span>{formatNumber(ribbitCount)}</span>
          </Link>
        </div>
      </CardFooter>
    </Card>
  );
}
