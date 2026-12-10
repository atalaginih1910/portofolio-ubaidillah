import { useState } from 'react';
import { AnimatePresence, MotionConfig, motion } from 'framer-motion';
import { Layers, Users } from 'lucide-react';
import BracketCard from '@/components/ui/BracketCard';
import type { ProjectCategory, ProjectItem } from '@/data/portfolio';

interface ProjectSplitShowcaseProps {
  projects: ProjectItem[];
}

type FilterOption = 'all' | ProjectCategory;

const FILTER_TABS: Array<{ id: FilterOption; label: string }> = [
  { id: 'all', label: 'Semua' },
  { id: 'mobile-web', label: 'Mobile & Web' },
  { id: 'qa', label: 'QA & Sistem' },
  { id: 'design', label: 'UI/UX & Desain' },
];

export default function ProjectSplitShowcase({ projects }: ProjectSplitShowcaseProps) {
  const [filter, setFilter] = useState<FilterOption>('all');
  const [selectedId, setSelectedId] = useState<string>(projects[0]?.id ?? '');
  const [fallbackIds, setFallbackIds] = useState<Record<string, boolean>>({});

  const visibleProjects =
    filter === 'all' ? projects : projects.filter((p) => p.category === filter);

  const activeProject =
    visibleProjects.find((p) => p.id === selectedId) ?? visibleProjects[0];

  const handleFilterChange = (nextFilter: FilterOption) => {
    setFilter(nextFilter);
    const nextList =
      nextFilter === 'all' ? projects : projects.filter((p) => p.category === nextFilter);
    if (nextList.length > 0 && !nextList.some((p) => p.id === selectedId)) {
      setSelectedId(nextList[0].id);
    }
  };

  if (!activeProject) return null;

  const previewSrc = fallbackIds[activeProject.id]
    ? activeProject.fallbackImage
    : activeProject.image;

  return (
    <MotionConfig reducedMotion="user">
      <div className="space-y-8">
        {/* Filter Tabs */}
        <div className="flex flex-wrap items-center gap-2" role="tablist" aria-label="Filter karya">
          {FILTER_TABS.map((tab) => {
            const isSelected = filter === tab.id;
            return (
              <button
                key={tab.id}
                type="button"
                role="tab"
                aria-selected={isSelected}
                onClick={() => handleFilterChange(tab.id)}
                className={`rounded-full border px-4 py-1.5 font-mono text-xs transition-colors cursor-pointer focus-visible:outline-2 focus-visible:outline-blue-400 ${
                  isSelected
                    ? 'border-blue-500 bg-blue-600 text-white'
                    : 'border-[#1E293B] bg-[#111827] text-slate-400 hover:border-blue-500/40 hover:text-slate-200'
                }`}
              >
                {tab.label}
              </button>
            );
          })}
        </div>

        {/* Split Master-Detail Layout */}
        <div className="grid gap-6 lg:grid-cols-12">
          {/* Left Panel: Numbered Project List */}
          <div className="space-y-3 lg:col-span-5">
            {visibleProjects.map((project) => {
              const isSelected = project.id === activeProject.id;

              return (
                <BracketCard
                  key={project.id}
                  as="button"
                  type="button"
                  onClick={() => setSelectedId(project.id)}
                  className={`flex w-full items-start gap-4 rounded-2xl border p-4 text-left transition-all cursor-pointer focus-visible:outline-2 focus-visible:outline-blue-400 ${
                    isSelected
                      ? 'border-blue-500 bg-[#111827] shadow-lg shadow-blue-950/20'
                      : 'border-[#1E293B] bg-[#111827]/60 hover:border-slate-700 hover:bg-[#111827]'
                  }`}
                >
                  <span
                    className={`flex h-9 w-9 shrink-0 items-center justify-center rounded-xl font-mono text-sm font-bold ${
                      isSelected
                        ? 'bg-blue-600 text-white'
                        : 'border border-[#1E293B] bg-[#0B111E] text-slate-400'
                    }`}
                  >
                    {project.number}
                  </span>

                  <div className="min-w-0 flex-1">
                    <span className="font-mono text-[11px] text-blue-400">
                      {project.categoryLabel}
                    </span>
                    <h3 className="mt-0.5 text-base font-bold text-slate-50">{project.title}</h3>
                    <p className="mt-1 truncate font-mono text-xs text-slate-400">
                      {project.role}
                    </p>
                  </div>
                </BracketCard>
              );
            })}
          </div>

          {/* Right Panel: Large Active Project Preview */}
          <div className="lg:col-span-7">
            <AnimatePresence mode="wait">
              <motion.div
                key={activeProject.id}
                initial={{ opacity: 0, y: 10 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: -8 }}
                transition={{ duration: 0.2 }}
              >
                <BracketCard
                  as="article"
                  className="overflow-hidden rounded-2xl border border-[#1E293B] bg-[#111827]"
                >
                  <div className="aspect-[16/10] w-full overflow-hidden border-b border-[#1E293B] bg-[#0B111E]">
                    <img
                      src={previewSrc}
                      alt={activeProject.title}
                      onError={() =>
                        setFallbackIds((prev) => ({ ...prev, [activeProject.id]: true }))
                      }
                      className="h-full w-full object-cover"
                    />
                  </div>

                  <div className="space-y-4 p-6">
                    <div className="flex flex-wrap items-center justify-between gap-2">
                      <span className="inline-flex items-center gap-1.5 font-mono text-xs text-blue-400">
                        <Layers className="h-3.5 w-3.5" />
                        <span>{activeProject.categoryLabel}</span>
                      </span>
                      <span className="inline-flex items-center gap-1.5 font-mono text-xs text-slate-400">
                        <Users className="h-3.5 w-3.5 text-slate-500" />
                        <span>{activeProject.role}</span>
                      </span>
                    </div>

                    <h3 className="text-2xl font-bold text-white">{activeProject.title}</h3>
                    <p className="text-sm leading-relaxed text-slate-300 sm:text-base">
                      {activeProject.summary}
                    </p>

                    <div className="flex flex-wrap gap-2 pt-2">
                      {activeProject.stack.map((tech) => (
                        <span
                          key={tech}
                          className="rounded-lg border border-[#1E293B] bg-[#0B111E] px-3 py-1 font-mono text-xs text-slate-200"
                        >
                          {tech}
                        </span>
                      ))}
                    </div>
                  </div>
                </BracketCard>
              </motion.div>
            </AnimatePresence>
          </div>
        </div>
      </div>
    </MotionConfig>
  );
}
