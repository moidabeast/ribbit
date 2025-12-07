import { useState } from 'react';
import { MessageSquare, Smile } from 'lucide-react';
import { Button } from '@/components/ui/button';
import { Textarea } from '@/components/ui/textarea';
import { Avatar, AvatarFallback, AvatarImage } from '@/components/ui/avatar';
import RibbitEmojiTray from '@/components/RibbitEmojiTray';
import type { Ribbit, EmojiCount } from '@/backend';
import { EmojiType } from '@/backend';
import { formatDistanceToNow } from 'date-fns';
import { 
  useGetRibbitEmojiCounts,
  useAddRibbitEmojiReaction,
  useGetUserRibbitEmoji,
  useCreateRibbit,
  useGetUserAvatarByUsername
} from '@/hooks/useQueries';
import { getUserId, getUsername } from '@/lib/user';
import { toast } from 'sonner';

interface RibbitItemProps {
  ribbit: Ribbit;
  depth?: number;
  postId: string;
}

const RIBBIT_EMOJI_MAP: Record<EmojiType, string> = {
  [EmojiType.thumbsUp]: '👍',
  [EmojiType.heart]: '❤️',
  [EmojiType.laugh]: '😂',
  [EmojiType.neutral]: '😐',
  [EmojiType.fire]: '🔥',
  [EmojiType.party]: '🎉',
  [EmojiType.frog]: '🐸',
  [EmojiType.surprised]: '😮',
};

export default function RibbitItem({ ribbit, depth = 0, postId }: RibbitItemProps) {
  const [showReplyForm, setShowReplyForm] = useState(false);
  const [showEmojiTray, setShowEmojiTray] = useState(false);
  const [replyContent, setReplyContent] = useState('');

  const userId = getUserId();
  const username = getUsername();
  const { mutate: addEmojiReaction, isPending: isEmojiPending } = useAddRibbitEmojiReaction();
  const { mutate: createReply, isPending: isCreatingReply } = useCreateRibbit();
  const { data: emojiCounts } = useGetRibbitEmojiCounts(ribbit.id);
  const userEmoji = useGetUserRibbitEmoji(ribbit.id, userId);
  const { data: ribbitUserAvatar } = useGetUserAvatarByUsername(ribbit.username);

  const timestamp = new Date(Number(ribbit.timestamp) / 1000000);
  const indentLevel = Math.min(depth, 5);

  const handleEmojiClick = (emoji: EmojiType) => {
    if (userEmoji === emoji) {
      const key = `emoji_ribbit_${ribbit.id}_${userId}`;
      localStorage.removeItem(key);
      window.dispatchEvent(new Event('storage'));
      setShowEmojiTray(false);
      return;
    }
    
    addEmojiReaction({ ribbitId: ribbit.id, userId: BigInt(userId), emoji });
    setShowEmojiTray(false);
  };

  const handleSubmitReply = () => {
    if (!replyContent.trim()) {
      toast.error('Reply cannot be empty');
      return;
    }

    createReply(
      { postId, parentId: ribbit.id, content: replyContent, username },
      {
        onSuccess: () => {
          setReplyContent('');
          setShowReplyForm(false);
          toast.success('Reply posted!');
        },
        onError: () => {
          toast.error('Failed to post reply');
        },
      }
    );
  };

  const getEmojiKey = (emoji: EmojiType): keyof EmojiCount => {
    switch (emoji) {
      case EmojiType.thumbsUp: return 'thumbsUp';
      case EmojiType.heart: return 'heart';
      case EmojiType.laugh: return 'laugh';
      case EmojiType.neutral: return 'neutral';
      case EmojiType.fire: return 'fire';
      case EmojiType.party: return 'party';
      case EmojiType.frog: return 'frog';
      case EmojiType.surprised: return 'surprised';
    }
  };

  const activeEmojis = emojiCounts 
    ? Object.entries(RIBBIT_EMOJI_MAP)
        .filter(([key]) => {
          const emojiKey = getEmojiKey(key as EmojiType);
          return emojiCounts && Number(emojiCounts[emojiKey]) > 0;
        })
        .map(([key, emoji]) => ({
          emoji: key as EmojiType,
          symbol: emoji,
          count: Number(emojiCounts[getEmojiKey(key as EmojiType)])
        }))
    : [];

  return (
    <div 
      className="py-3"
      style={{ 
        marginLeft: `${indentLevel * 1.5}rem`,
        borderLeft: depth > 0 ? '2px solid hsl(var(--border))' : 'none',
        paddingLeft: depth > 0 ? '1rem' : '0'
      }}
    >
      <div className="flex items-start gap-3">
        <Avatar className="h-8 w-8 bg-primary/10 flex-shrink-0">
          {ribbitUserAvatar ? (
            <AvatarImage src={ribbitUserAvatar.getDirectURL()} alt={ribbit.username} />
          ) : (
            <AvatarFallback className="text-sm">🐸</AvatarFallback>
          )}
        </Avatar>
        <div className="flex-1 min-w-0">
          <div className="flex items-center gap-2 text-sm text-muted-foreground mb-1">
            <span className="font-medium">{ribbit.username}</span>
            <span>•</span>
            <span>{formatDistanceToNow(timestamp, { addSuffix: true })}</span>
          </div>
          <p className="text-sm text-foreground/90 whitespace-pre-wrap mb-2">{ribbit.content}</p>
          
          <div className="flex items-center gap-2 mb-2">
            <Button
              variant="ghost"
              size="sm"
              onClick={() => setShowReplyForm(!showReplyForm)}
              className="h-7 px-2 text-xs text-muted-foreground hover:text-foreground"
            >
              <MessageSquare className="h-3 w-3 mr-1" />
              Reply
            </Button>
            <div className="relative">
              <Button
                variant="ghost"
                size="sm"
                onClick={() => setShowEmojiTray(!showEmojiTray)}
                className="h-7 px-2 text-xs text-muted-foreground hover:text-foreground"
              >
                <Smile className="h-3 w-3 mr-1" />
                React
              </Button>
              {showEmojiTray && emojiCounts && (
                <div className="absolute top-full left-0 mt-1 z-10">
                  <RibbitEmojiTray
                    counts={emojiCounts}
                    userEmoji={userEmoji}
                    onEmojiClick={handleEmojiClick}
                    isPending={isEmojiPending}
                  />
                </div>
              )}
            </div>
          </div>

          {activeEmojis.length > 0 && (
            <div className="flex items-center gap-1 flex-wrap mb-2">
              {activeEmojis.map(({ emoji, symbol, count }) => (
                <button
                  key={emoji}
                  onClick={() => handleEmojiClick(emoji)}
                  disabled={isEmojiPending}
                  className={`inline-flex items-center gap-1 px-2 py-1 rounded-full text-xs transition-all hover:scale-105 ${
                    userEmoji === emoji
                      ? 'bg-primary/20 border border-primary/40'
                      : 'bg-muted/50 border border-border/50 hover:bg-muted'
                  }`}
                >
                  <span>{symbol}</span>
                  <span className="font-medium">{count}</span>
                </button>
              ))}
            </div>
          )}

          {showReplyForm && (
            <div className="mt-3 space-y-2">
              <Textarea
                placeholder="Write a reply..."
                value={replyContent}
                onChange={(e) => setReplyContent(e.target.value)}
                rows={3}
                className="text-sm"
              />
              <div className="flex items-center justify-between">
                <span className="text-xs text-muted-foreground">Replying as {username}</span>
                <div className="flex gap-2">
                  <Button
                    variant="ghost"
                    size="sm"
                    onClick={() => {
                      setShowReplyForm(false);
                      setReplyContent('');
                    }}
                  >
                    Cancel
                  </Button>
                  <Button
                    size="sm"
                    onClick={handleSubmitReply}
                    disabled={isCreatingReply}
                  >
                    {isCreatingReply ? 'Posting...' : 'Post Reply'}
                  </Button>
                </div>
              </div>
            </div>
          )}
        </div>
      </div>
    </div>
  );
}
