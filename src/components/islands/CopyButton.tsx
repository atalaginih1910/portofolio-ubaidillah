import { useState } from 'react';
import { Check, Copy } from 'lucide-react';

interface CopyButtonProps {
  value: string;
  label?: string;
}

export default function CopyButton({ value, label = 'Salin Email' }: CopyButtonProps) {
  const [copied, setCopied] = useState(false);

  const handleCopy = async () => {
    if (!navigator.clipboard) return;
    try {
      await navigator.clipboard.writeText(value);
      setCopied(true);
      window.setTimeout(() => setCopied(false), 2000);
    } catch {
      setCopied(false);
    }
  };

  return (
    <button
      type="button"
      onClick={handleCopy}
      aria-label={copied ? `${value} berhasil disalin` : `Salin ${value}`}
      className={`inline-flex items-center justify-center gap-2 rounded-xl border px-4 py-2.5 font-mono text-xs transition-colors focus-visible:outline-2 focus-visible:outline-blue-400 cursor-pointer ${
        copied
          ? 'border-blue-500 bg-blue-500/15 text-blue-300'
          : 'border-[#1E293B] bg-[#0B111E] text-slate-200 hover:border-blue-500/50 hover:text-white'
      }`}
    >
      {copied ? <Check className="h-3.5 w-3.5 text-blue-400" /> : <Copy className="h-3.5 w-3.5 text-slate-400" />}
      <span>{copied ? 'Tersalin!' : label}</span>
    </button>
  );
}
