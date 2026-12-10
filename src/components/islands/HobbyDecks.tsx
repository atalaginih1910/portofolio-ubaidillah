import { useState } from 'react';
import { AnimatePresence, MotionConfig, motion, type PanInfo } from 'framer-motion';
import { ChevronLeft, ChevronRight, Compass, Dumbbell, Image as ImageIcon, Palette } from 'lucide-react';
import BracketCard from '@/components/ui/BracketCard';
import type { HobbyDeck } from '@/data/portfolio';

interface HobbyDecksProps {
  decks: HobbyDeck[];
}

function getDeckIcon(id: HobbyDeck['id']) {
  switch (id) {
    case 'lari':
      return Dumbbell;
    case 'desain':
      return Palette;
    case 'alam':
      return Compass;
  }
}

function HobbyCardCarousel({ deck }: { deck: HobbyDeck }) {
  const [index, setIndex] = useState(0);
  const [direction, setDirection] = useState(1);
  const [failedSrcs, setFailedSrcs] = useState<Record<string, boolean>>({});

  const total = deck.slides.length;
  const activeSlide = deck.slides[index % total];
  const Icon = getDeckIcon(deck.id);

  const paginate = (step: number) => {
    if (total <= 1) return;
    setDirection(step);
    setIndex((prev) => (prev + step + total) % total);
  };

  const handleDragEnd = (_: MouseEvent | TouchEvent | PointerEvent, info: PanInfo) => {
    if (info.offset.x < -40 || info.velocity.x < -280) {
      paginate(1);
    } else if (info.offset.x > 40 || info.velocity.x > 280) {
      paginate(-1);
    }
  };

  if (!activeSlide) return null;

  const isMissing = Boolean(failedSrcs[activeSlide.src]);

  return (
    <BracketCard
      as="article"
      className="flex flex-col overflow-hidden rounded-2xl border border-[#1E293B] bg-[#111827]"
    >
      {/* Swipeable Carousel Viewport */}
      <div className="relative aspect-[4/3] w-full overflow-hidden border-b border-[#1E293B] bg-[#0B111E]">
        <AnimatePresence mode="wait" custom={direction}>
          <motion.div
            key={`${deck.id}-${index}`}
            custom={direction}
            initial={{ opacity: 0, scale: 0.96, x: direction > 0 ? 36 : -36 }}
            animate={{ opacity: 1, scale: 1, x: 0 }}
            exit={{ opacity: 0, scale: 0.96, x: direction > 0 ? -36 : 36 }}
            transition={{ type: 'spring', stiffness: 300, damping: 26 }}
            drag="x"
            dragConstraints={{ left: 0, right: 0 }}
            dragElastic={0.22}
            onDragEnd={handleDragEnd}
            className="h-full w-full cursor-grab active:cursor-grabbing select-none"
          >
            {!isMissing ? (
              <img
                src={activeSlide.src}
                alt={activeSlide.caption}
                draggable={false}
                loading="lazy"
                onError={() =>
                  setFailedSrcs((prev) => ({ ...prev, [activeSlide.src]: true }))
                }
                className="h-full w-full object-cover"
              />
            ) : (
              <div className="flex h-full w-full flex-col items-center justify-center bg-gradient-to-br from-[#111827] to-[#0B111E] p-5 text-center">
                <div className="flex h-14 w-14 items-center justify-center rounded-2xl border border-blue-500/35 bg-blue-500/10 text-blue-400">
                  <ImageIcon className="h-6 w-6" />
                </div>
                <p className="mt-3 text-sm font-medium text-slate-200">{activeSlide.caption}</p>
                <span className="mt-2 rounded border border-[#1E293B] bg-[#0B111E] px-2.5 py-0.5 font-mono text-[10px] text-slate-400">
                  {activeSlide.fileHint}
                </span>
              </div>
            )}
          </motion.div>
        </AnimatePresence>

        {/* Prev / Next Controls */}
        <div className="pointer-events-none absolute inset-x-3 top-1/2 flex -translate-y-1/2 items-center justify-between">
          <button
            type="button"
            onClick={() => paginate(-1)}
            aria-label={`Foto sebelumnya untuk ${deck.title}`}
            className="pointer-events-auto flex h-8 w-8 items-center justify-center rounded-full border border-[#1E293B] bg-[#0B111E]/85 text-slate-200 backdrop-blur-sm transition-colors hover:border-blue-500 hover:text-white cursor-pointer"
          >
            <ChevronLeft className="h-4 w-4" />
          </button>
          <button
            type="button"
            onClick={() => paginate(1)}
            aria-label={`Foto berikutnya untuk ${deck.title}`}
            className="pointer-events-auto flex h-8 w-8 items-center justify-center rounded-full border border-[#1E293B] bg-[#0B111E]/85 text-slate-200 backdrop-blur-sm transition-colors hover:border-blue-500 hover:text-white cursor-pointer"
          >
            <ChevronRight className="h-4 w-4" />
          </button>
        </div>

        {/* Slide Dots */}
        <div className="absolute bottom-3 left-1/2 flex -translate-x-1/2 items-center gap-1.5 rounded-full border border-[#1E293B] bg-[#0B111E]/80 px-2.5 py-1 backdrop-blur-sm">
          {deck.slides.map((slide, sIdx) => (
            <button
              key={slide.fileHint}
              type="button"
              onClick={() => {
                setDirection(sIdx >= index ? 1 : -1);
                setIndex(sIdx);
              }}
              aria-label={`Slide ${sIdx + 1}`}
              className={`h-1.5 rounded-full transition-all cursor-pointer ${
                sIdx === index ? 'w-5 bg-blue-500' : 'w-1.5 bg-slate-600 hover:bg-slate-400'
              }`}
            />
          ))}
        </div>
      </div>

      {/* Card Footer Info */}
      <div className="flex flex-1 flex-col justify-between p-5 space-y-3">
        <div>
          <span className="inline-flex items-center gap-1.5 font-mono text-[11px] text-blue-400">
            <Icon className="h-3.5 w-3.5" />
            <span>{deck.tag}</span>
          </span>
          <h4 className="mt-1.5 text-lg font-bold text-white">{deck.title}</h4>
        </div>
        <p className="text-sm text-slate-400">{activeSlide.caption}</p>
      </div>
    </BracketCard>
  );
}

export default function HobbyDecks({ decks }: HobbyDecksProps) {
  return (
    <MotionConfig reducedMotion="user">
      <div className="grid gap-6 md:grid-cols-3">
        {decks.map((deck) => (
          <HobbyCardCarousel key={deck.id} deck={deck} />
        ))}
      </div>
    </MotionConfig>
  );
}
