import { Button } from '@/components/ui/button';
import { EmojiType } from '@/backend';
import type { EmojiCount } from '@/backend';

interface RibbitEmojiTrayProps {
  counts: EmojiCount;
  userEmoji: EmojiType | null;
  onEmojiClick: (emoji: EmojiType) => void;
  isPending?: boolean;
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

const RIBBIT_EMOJI_ORDER: EmojiType[] = [
  EmojiType.thumbsUp,
  EmojiType.heart,
  EmojiType.laugh,
  EmojiType.neutral,
  EmojiType.fire,
  EmojiType.party,
];

export default function RibbitEmojiTray({ counts, userEmoji, onEmojiClick, isPending }: RibbitEmojiTrayProps) {
  const getEmojiKey = (emoji: EmojiType): keyof EmojiCount => {
    switch (emoji) {
      case EmojiType.thumbsUp:
        return 'thumbsUp';
      case EmojiType.heart:
        return 'heart';
      case EmojiType.laugh:
        return 'laugh';
      case EmojiType.neutral:
        return 'neutral';
      case EmojiType.fire:
        return 'fire';
      case EmojiType.party:
        return 'party';
      case EmojiType.frog:
        return 'frog';
      case EmojiType.surprised:
        return 'surprised';
    }
  };

  return (
    <div className="flex items-center gap-1 p-2 bg-background border border-border rounded-lg shadow-lg">
      {RIBBIT_EMOJI_ORDER.map((emoji) => {
        const emojiKey = getEmojiKey(emoji);
        const count = Number(counts[emojiKey]);
        const isSelected = userEmoji === emoji;
        
        return (
          <Button
            key={emoji}
            variant="ghost"
            size="sm"
            onClick={() => onEmojiClick(emoji)}
            disabled={isPending}
            className={`h-10 w-10 p-0 transition-all hover:scale-125 hover:bg-primary/10 ${
              isSelected ? 'bg-primary/20 scale-110' : ''
            }`}
          >
            <span className="text-xl">{RIBBIT_EMOJI_MAP[emoji]}</span>
          </Button>
        );
      })}
    </div>
  );
}
