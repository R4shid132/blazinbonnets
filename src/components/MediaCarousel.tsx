import { useEffect, useRef, useState } from 'react';
import { ChevronLeft, ChevronRight, Play, ImageOff } from 'lucide-react';
import { motion, AnimatePresence, useReducedMotion } from 'framer-motion';
import { Button } from '@/components/ui/button';

interface MediaItem {
  type: 'image' | 'video';
  src: string;
  poster?: string;
}

interface MediaCarouselProps {
  items: MediaItem[];
  alt: string;
  aspect?: string;
  autoPlay?: boolean;
  intervalMs?: number;
  showThumbnails?: boolean;
  showArrows?: boolean;
  rounded?: string;
  fit?: 'cover' | 'contain';
}

export default function MediaCarousel({
  items,
  alt,
  aspect = 'aspect-[16/10]',
  autoPlay = true,
  intervalMs = 3500,
  showThumbnails = false,
  showArrows = true,
  rounded = 'rounded-lg',
  fit = 'cover',
}: MediaCarouselProps) {
  const [index, setIndex] = useState(0);
  const [isHover, setIsHover] = useState(false);
  const [paused, setPaused] = useState(false);
  const [failedSources, setFailedSources] = useState<Set<string>>(() => new Set());
  const markFailed = (src: string) => setFailedSources(old => old.has(src) ? old : new Set([...old, src]));
  const timer = useRef<number | null>(null);

  const reducedMotion = useReducedMotion();
  const total = items.length;
  const safeIndex = index < total ? index : 0;
  const current = items[safeIndex];

  useEffect(() => {
    if (!autoPlay || paused || reducedMotion || total <= 1 || isHover || current?.type === 'video') return;
    timer.current = window.setTimeout(() => {
      setIndex(i => (i + 1) % total);
    }, intervalMs);
    return () => {
      if (timer.current) window.clearTimeout(timer.current);
    };
  }, [index, autoPlay, paused, total, isHover, intervalMs, current, reducedMotion]);

  if (!current) return null;

  const go = (dir: number) => { setPaused(true); setIndex(i => (i + dir + total) % total); };

  return (
    <div className="w-full min-w-0">
    <div
      className={`relative ${aspect} w-full overflow-hidden ${rounded} bg-background group/carousel`}
      onMouseEnter={() => setIsHover(true)}
      onMouseLeave={() => setIsHover(false)}
      onFocusCapture={() => setPaused(true)}
    >
      <AnimatePresence mode="wait">
        <motion.div
          key={index}
          initial={{ opacity: 0 }}
          animate={{ opacity: 1, scale: 1 }}
          exit={{ opacity: 0 }}
          transition={{ duration: reducedMotion ? 0 : 0.45, ease: [0.22, 1, 0.36, 1] }}
          className="absolute inset-0"
        >
          {failedSources.has(current.src) ? (
            <div role="status" className="h-full w-full flex flex-col items-center justify-center gap-2 px-10 text-center text-sm text-muted-foreground">
              <ImageOff aria-hidden="true" className="h-7 w-7" />
              <span>{current.type === 'video' ? 'Video' : 'Photo'} temporarily unavailable</span>
              <span className="text-xs">Ask us for current photos or details.</span>
            </div>
          ) : current.type === 'video' ? (
            <video
              src={current.src}
              poster={current.poster}
              controls
              playsInline
              preload="metadata"
              onError={() => markFailed(current.src)}
              className={`relative w-full h-full ${fit === 'contain' ? 'object-contain' : 'object-cover'} bg-background`}
            />
          ) : (
            <img
              src={current.src}
              alt={`${alt} – photo ${index + 1}`}
              loading={safeIndex === 0 ? "eager" : "lazy"}
              decoding="async"
              onError={() => markFailed(current.src)}
              className={`relative w-full h-full ${fit === 'contain' ? 'object-contain' : 'object-cover'}`}
            />
          )}
        </motion.div>
      </AnimatePresence>


      {/* Video badge */}
      {current.type === 'video' && (
        <div className="absolute top-3 left-3 flex items-center gap-1 px-2 py-1 rounded-md bg-background/60 backdrop-blur-md border border-border/50 text-[10px] font-heading font-semibold uppercase tracking-wider text-foreground">
          <Play className="w-3 h-3 fill-primary text-primary" /> Video
        </div>
      )}

      {/* Arrows */}
      {showArrows && total > 1 && (
        <>
          <Button
            variant="ghost"
            size="icon"
            type="button"
            onClick={(e) => { e.preventDefault(); e.stopPropagation(); go(-1); }}
            aria-label="Previous gallery item"
            className="absolute left-2 top-1/2 -translate-y-1/2 h-11 w-11 p-2 rounded-full bg-background/50 backdrop-blur-md border border-border/50 text-foreground opacity-100 transition-opacity hover:bg-primary hover:text-primary-foreground"
          >
            <ChevronLeft className="w-4 h-4" />
          </Button>
          <Button
            variant="ghost"
            size="icon"
            type="button"
            onClick={(e) => { e.preventDefault(); e.stopPropagation(); go(1); }}
            aria-label="Next gallery item"
            className="absolute right-2 top-1/2 -translate-y-1/2 h-11 w-11 p-2 rounded-full bg-background/50 backdrop-blur-md border border-border/50 text-foreground opacity-100 transition-opacity hover:bg-primary hover:text-primary-foreground"
          >
            <ChevronRight className="w-4 h-4" />
          </Button>
        </>
      )}

      {/* Counter */}
      {total > 1 && (
        <div className="absolute bottom-3 right-3 px-2 py-0.5 rounded-md bg-background/50 backdrop-blur-md border border-border/50 text-[10px] font-heading font-semibold text-foreground">
          {safeIndex + 1} / {total}
        </div>
      )}

    </div>
      {showThumbnails && total > 1 && (
        <div className="mt-3 flex gap-2 overflow-x-auto pb-2" aria-label="Vehicle gallery thumbnails">
          {items.map((item, i) => (
            <Button
              key={`${item.src}-${i}`}
              variant="outline"
              aria-label={`View ${item.type === 'video' ? 'video' : 'photo'} ${i + 1}`}
              aria-pressed={i === safeIndex}
              onClick={() => { setIndex(i); setPaused(true); }}
              className={`h-16 w-20 shrink-0 overflow-hidden rounded-md p-0 ${i === safeIndex ? 'border-primary ring-1 ring-primary' : 'border-border opacity-70 hover:opacity-100'}`}
            >
              {failedSources.has(item.src) ? <ImageOff aria-hidden="true" className="text-muted-foreground" /> : item.type === 'image' ? (
                <img src={item.src} alt="" onError={() => markFailed(item.src)} loading="lazy" className="h-full w-full object-contain bg-background" />
              ) : <Play className="text-primary" />}
            </Button>
          ))}
        </div>
      )}
    </div>
  );
}

export function buildMediaItems(images: string[] = [], videos: string[] = []): MediaItem[] {
  return [
    ...images.map(src => ({ type: 'image' as const, src })),
    ...videos.map(src => ({ type: 'video' as const, src, poster: images[0] })),
  ];
}
