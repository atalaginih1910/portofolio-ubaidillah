import { useState } from 'react';
import { User } from 'lucide-react';
import BracketCard from '@/components/ui/BracketCard';

interface ProfilePortraitProps {
  sources: string[];
  alt: string;
}

export default function ProfilePortrait({ sources, alt }: ProfilePortraitProps) {
  const [sourceIndex, setSourceIndex] = useState(0);
  const [exhausted, setExhausted] = useState(false);

  const handleImageError = () => {
    if (sourceIndex + 1 < sources.length) {
      setSourceIndex(sourceIndex + 1);
    } else {
      setExhausted(true);
    }
  };

  return (
    <div className="group relative mx-auto w-full max-w-[360px]">
      {/* Blue decorative frame offset */}
      <div
        aria-hidden="true"
        className="absolute -inset-2 rounded-3xl border border-blue-500/25 bg-blue-500/5 transition-colors duration-500 group-hover:border-blue-400/50"
      />

      <BracketCard className="relative aspect-[4/5] w-full overflow-hidden rounded-2xl border border-[#1E293B] bg-[#111827] shadow-2xl shadow-blue-950/30">
        {!exhausted ? (
          <img
            src={sources[sourceIndex]}
            alt={alt}
            fetchPriority="high"
            onError={handleImageError}
            className="h-full w-full object-cover grayscale transition-all duration-500 ease-out group-hover:grayscale-0 group-hover:scale-[1.03]"
          />
        ) : (
          <div className="flex h-full w-full flex-col items-center justify-center bg-gradient-to-b from-[#111827] to-[#0B111E] p-6 text-center grayscale transition-all duration-500 group-hover:grayscale-0">
            <div className="flex h-24 w-24 items-center justify-center rounded-2xl border border-blue-500/40 bg-blue-500/10 text-blue-400">
              <User className="h-10 w-10" />
            </div>
            <p className="mt-5 font-display text-2xl font-bold text-white">Ubaidillah A. A.</p>
            <p className="mt-1 font-mono text-xs text-blue-400">XII PPLG · ESEFTWO</p>
            <span className="mt-6 rounded-md border border-[#1E293B] bg-[#0B111E] px-3 py-1 font-mono text-[11px] text-slate-400">
              public/images/profile/profile.jpg
            </span>
          </div>
        )}
      </BracketCard>
    </div>
  );
}
