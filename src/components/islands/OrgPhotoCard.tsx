import { useState } from 'react';
import { Compass } from 'lucide-react';
import BracketCard from '@/components/ui/BracketCard';
import type { OrgPhotoItem } from '@/data/portfolio';

interface OrgPhotoCardProps {
  photo: OrgPhotoItem;
}

export default function OrgPhotoCard({ photo }: OrgPhotoCardProps) {
  const [missing, setMissing] = useState(false);

  return (
    <BracketCard
      as="figure"
      className="group overflow-hidden rounded-2xl border border-[#1E293B] bg-[#111827] transition-colors hover:border-blue-500/40"
    >
      <div className="relative aspect-[4/3] overflow-hidden border-b border-[#1E293B] bg-[#0B111E]">
        {!missing ? (
          <img
            src={photo.src}
            alt={photo.title}
            loading="lazy"
            onError={() => setMissing(true)}
            className="h-full w-full object-cover transition-transform duration-500 group-hover:scale-[1.05]"
          />
        ) : (
          <div className="flex h-full w-full flex-col items-center justify-center bg-gradient-to-br from-[#111827] to-[#0B111E] p-5 text-center transition-transform duration-500 group-hover:scale-[1.03]">
            <div className="flex h-12 w-12 items-center justify-center rounded-xl border border-blue-500/35 bg-blue-500/10 text-blue-400">
              <Compass className="h-5 w-5" />
            </div>
            <span className="mt-3 rounded border border-[#1E293B] bg-[#0B111E] px-2.5 py-0.5 font-mono text-[10px] text-slate-400">
              {photo.fileHint}
            </span>
          </div>
        )}
      </div>
      <figcaption className="flex items-center justify-between gap-2 p-4">
        <span className="text-sm font-medium text-slate-100">{photo.title}</span>
        <span className="shrink-0 font-mono text-[11px] text-blue-400">{photo.org}</span>
      </figcaption>
    </BracketCard>
  );
}
