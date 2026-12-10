import { useEffect, useState } from 'react';
import { Compass, Cpu, FolderKanban, Mail, Terminal, User } from 'lucide-react';

interface NavSection {
  id: string;
  label: string;
  icon: typeof User;
}

const SECTIONS: NavSection[] = [
  { id: 'profil', label: 'Profil', icon: User },
  { id: 'terminal', label: 'Terminal', icon: Terminal },
  { id: 'stack', label: 'Tech Stack', icon: Cpu },
  { id: 'karya', label: 'Karya', icon: FolderKanban },
  { id: 'organisasi-hobi', label: 'Organisasi & Hobi', icon: Compass },
  { id: 'kontak', label: 'Kontak', icon: Mail },
];

export default function SidebarRail() {
  const [activeId, setActiveId] = useState<string>('profil');

  useEffect(() => {
    const elements = SECTIONS.map((s) => document.getElementById(s.id)).filter(
      (el): el is HTMLElement => Boolean(el)
    );
    if (elements.length === 0) return;

    const observer = new IntersectionObserver(
      (entries) => {
        const visible = entries
          .filter((entry) => entry.isIntersecting)
          .sort((a, b) => b.intersectionRatio - a.intersectionRatio);

        if (visible[0]?.target.id) {
          setActiveId(visible[0].target.id);
        }
      },
      {
        rootMargin: '-25% 0px -45% 0px',
        threshold: [0.1, 0.3, 0.6],
      }
    );

    elements.forEach((el) => observer.observe(el));
    return () => observer.disconnect();
  }, []);

  return (
    <>
      {/* Desktop Fixed Left Sidebar Rail */}
      <aside
        aria-label="Navigasi samping"
        className="fixed inset-y-0 left-0 z-50 hidden w-[72px] flex-col items-center justify-between border-r border-[#1E293B] bg-[#0B111E]/95 py-6 backdrop-blur-md md:flex"
      >
        <a
          href="#profil"
          aria-label="Ke atas"
          className="flex h-10 w-10 items-center justify-center rounded-xl border border-[#1E293B] bg-[#111827] font-display text-lg font-extrabold tracking-tight text-white transition-colors hover:border-blue-500/60"
        >
          <span>U</span>
          <span className="text-blue-500">.</span>
        </a>

        <nav aria-label="Navigasi section" className="flex flex-col items-center gap-3">
          {SECTIONS.map((item) => {
            const Icon = item.icon;
            const isActive = activeId === item.id;

            return (
              <a
                key={item.id}
                href={`#${item.id}`}
                title={item.label}
                aria-label={item.label}
                aria-current={isActive ? 'location' : undefined}
                onClick={() => setActiveId(item.id)}
                className={`group relative flex h-10 w-10 items-center justify-center rounded-xl border transition-all focus-visible:outline-2 focus-visible:outline-blue-400 ${
                  isActive
                    ? 'border-blue-500/60 bg-blue-500/15 text-blue-400'
                    : 'border-transparent text-slate-400 hover:border-[#1E293B] hover:bg-[#111827] hover:text-slate-100'
                }`}
              >
                <Icon className="h-[18px] w-[18px]" />
                <span
                  aria-hidden="true"
                  className={`absolute -right-2 h-1.5 w-1.5 rounded-full transition-all ${
                    isActive ? 'bg-blue-400 scale-100' : 'bg-white/0 scale-0'
                  }`}
                />
                <span className="pointer-events-none absolute left-14 whitespace-nowrap rounded-md border border-[#1E293B] bg-[#111827] px-2.5 py-1 font-mono text-[11px] text-slate-100 opacity-0 shadow-lg transition-opacity group-hover:opacity-100">
                  {item.label}
                </span>
              </a>
            );
          })}
        </nav>

        <div className="flex flex-col items-center gap-1.5">
          <span className="h-2 w-2 rounded-full bg-blue-500" />
          <span className="font-mono text-[10px] text-slate-500">ID</span>
        </div>
      </aside>

      {/* Mobile Bottom Navigation Bar */}
      <nav
        aria-label="Navigasi mobile"
        className="fixed inset-x-0 bottom-0 z-50 flex items-center justify-around border-t border-[#1E293B] bg-[#0B111E]/95 px-2 py-2 backdrop-blur-md md:hidden"
      >
        {SECTIONS.map((item) => {
          const Icon = item.icon;
          const isActive = activeId === item.id;

          return (
            <a
              key={item.id}
              href={`#${item.id}`}
              aria-label={item.label}
              aria-current={isActive ? 'location' : undefined}
              onClick={() => setActiveId(item.id)}
              className={`relative flex flex-col items-center gap-1 rounded-lg px-2.5 py-1.5 transition-colors ${
                isActive ? 'text-blue-400' : 'text-slate-400 hover:text-slate-200'
              }`}
            >
              <Icon className="h-4 w-4" />
              <span
                aria-hidden="true"
                className={`h-1 w-1 rounded-full transition-colors ${
                  isActive ? 'bg-white' : 'bg-transparent'
                }`}
              />
            </a>
          );
        })}
      </nav>
    </>
  );
}
