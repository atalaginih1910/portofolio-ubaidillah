import { useEffect, useState } from 'react';
import { RotateCcw, Terminal as TerminalIcon } from 'lucide-react';
import BracketCard from '@/components/ui/BracketCard';
import type { TerminalCommandLine } from '@/data/portfolio';

interface BashTerminalProps {
  title: string;
  lines: TerminalCommandLine[];
}

export default function BashTerminal({ title, lines }: BashTerminalProps) {
  const [lineIndex, setLineIndex] = useState(0);
  const [charIndex, setCharIndex] = useState(0);
  const [showOutput, setShowOutput] = useState(false);
  const [runId, setRunId] = useState(0);

  useEffect(() => {
    const prefersReduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    if (prefersReduced) {
      setLineIndex(lines.length);
      return;
    }

    setLineIndex(0);
    setCharIndex(0);
    setShowOutput(false);
  }, [lines.length, runId]);

  useEffect(() => {
    if (lineIndex >= lines.length) return;
    const current = lines[lineIndex];
    if (!current) return;

    if (charIndex < current.command.length) {
      const t = window.setTimeout(() => setCharIndex((c) => c + 1), 45);
      return () => window.clearTimeout(t);
    }

    if (!showOutput) {
      const t = window.setTimeout(() => setShowOutput(true), 160);
      return () => window.clearTimeout(t);
    }

    const nextTimer = window.setTimeout(() => {
      setLineIndex((idx) => idx + 1);
      setCharIndex(0);
      setShowOutput(false);
    }, 260);

    return () => window.clearTimeout(nextTimer);
  }, [lineIndex, charIndex, showOutput, lines]);

  const handleReplay = () => {
    setRunId((n) => n + 1);
  };

  return (
    <BracketCard className="overflow-hidden rounded-2xl border border-[#1E293B] bg-[#111827] shadow-xl">
      {/* Terminal Header */}
      <div className="flex items-center justify-between border-b border-[#1E293B] bg-[#0F172A] px-4 py-3">
        <div className="flex items-center gap-2">
          <span className="h-3 w-3 rounded-full bg-slate-700" />
          <span className="h-3 w-3 rounded-full bg-slate-700" />
          <span className="h-3 w-3 rounded-full bg-blue-500" />
          <span className="ml-2 flex items-center gap-1.5 font-mono text-xs text-slate-300">
            <TerminalIcon className="h-3.5 w-3.5 text-blue-400" />
            <span>{title}</span>
          </span>
        </div>

        <button
          type="button"
          onClick={handleReplay}
          aria-label="Putar ulang animasi terminal"
          className="rounded-md border border-[#1E293B] bg-[#111827] p-1.5 text-slate-400 transition-colors hover:border-blue-500/50 hover:text-blue-400 cursor-pointer"
        >
          <RotateCcw className="h-3.5 w-3.5" />
        </button>
      </div>

      {/* Terminal Body */}
      <div className="min-h-[264px] space-y-2.5 bg-[#0B111E]/90 p-5 font-mono text-xs sm:text-sm">
        {lines.map((item, idx) => {
          if (idx > lineIndex) return null;

          const isDoneLine = idx < lineIndex;
          const typedCommand = isDoneLine ? item.command : item.command.slice(0, charIndex);
          const outputVisible = isDoneLine || showOutput;

          return (
            <div key={item.command} className="space-y-0.5">
              <div className="flex items-center gap-2">
                <span className="text-blue-400">$</span>
                <span className="text-slate-100">{typedCommand}</span>
                {!isDoneLine && !showOutput && (
                  <span className="terminal-cursor inline-block h-4 w-2 bg-blue-400" />
                )}
              </div>
              {outputVisible && (
                <p className="pl-4 text-blue-300/90">{item.output}</p>
              )}
            </div>
          );
        })}

        {lineIndex >= lines.length && (
          <div className="flex items-center gap-2 pt-1">
            <span className="text-blue-400">$</span>
            <span className="terminal-cursor inline-block h-4 w-2 bg-blue-400" />
          </div>
        )}
      </div>
    </BracketCard>
  );
}
