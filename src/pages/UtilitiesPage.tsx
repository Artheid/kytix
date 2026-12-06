import { Braces, ChevronRight, KeyRound, Palette, Regex, Ruler, Search, ShieldCheck } from 'lucide-react';
import { useEffect, useMemo, useState } from 'react';
import { SkeletonLoader } from '../components/SkeletonLoader';
import { ThemeToggle } from '../components/ThemeToggle';
import { ColorTool } from '../components/tools/ColorTool';
import { CryptoTool } from '../components/tools/CryptoTool';
import { EncoderTool } from '../components/tools/EncoderTool';
import { JsonTool } from '../components/tools/JsonTool';
import { LayoutTool } from '../components/tools/LayoutTool';
import { RegexTool } from '../components/tools/RegexTool';
import { PageId, UTILITIES_CATALOG, UtilityId } from '../types/omnikit';

interface UtilitiesPageProps {
  activeTool: UtilityId;
  onSelectTool: (toolId: UtilityId) => void;
  isDark: boolean;
  onToggleTheme: () => void;
  onNavigate: (page: PageId) => void;
}

const TOOL_ICONS: Record<UtilityId, typeof Braces> = {
  json: Braces,
  color: Palette,
  crypto: KeyRound,
  encoder: ShieldCheck,
  regex: Regex,
  layout: Ruler,
};

export function UtilitiesPage({
  activeTool,
  onSelectTool,
  isDark,
  onToggleTheme,
  onNavigate,
}: UtilitiesPageProps) {
  const [query, setQuery] = useState('');
  const [loading, setLoading] = useState(false);

  const filteredTools = useMemo(() => {
    const q = query.trim().toLowerCase();
    if (!q) return UTILITIES_CATALOG;
    return UTILITIES_CATALOG.filter(
      (t) =>
        t.name.toLowerCase().includes(q) ||
        t.category.toLowerCase().includes(q) ||
        t.description.toLowerCase().includes(q)
    );
  }, [query]);

  const currentDefinition =
    UTILITIES_CATALOG.find((t) => t.id === activeTool) ?? UTILITIES_CATALOG[0];

  useEffect(() => {
    setLoading(true);
    const timer = window.setTimeout(() => {
      setLoading(false);
    }, 140);
    return () => window.clearTimeout(timer);
  }, [activeTool]);

  return (
    <div className="mx-auto max-w-7xl px-4 py-8 sm:px-6 lg:px-8">
      {/* Contextual Workbench Header */}
      <div className="flex flex-col justify-between gap-4 border-b border-gray-200 pb-5 sm:flex-row sm:items-center dark:border-gray-800">
        <nav aria-label="Breadcrumb" className="flex items-center gap-2 text-sm">
          <button
            type="button"
            onClick={() => onNavigate('overview')}
            className="text-gray-500 transition-colors hover:text-gray-900 dark:text-zinc-400 dark:hover:text-zinc-100"
          >
            OmniKit
          </button>
          <ChevronRight className="h-4 w-4 text-gray-400" aria-hidden="true" />
          <span className="text-gray-500 dark:text-zinc-400">Utilities</span>
          <ChevronRight className="h-4 w-4 text-gray-400" aria-hidden="true" />
          <span className="font-medium text-gray-900 dark:text-zinc-100">
            {currentDefinition.shortName}
          </span>
        </nav>

        <div className="flex items-center gap-3">
          <ThemeToggle isDark={isDark} onToggle={onToggleTheme} />
        </div>
      </div>

      <div className="mt-8 grid gap-8 lg:grid-cols-[260px_minmax(0,1fr)]">
        {/* Sidebar Navigation */}
        <aside className="space-y-4">
          <div className="relative">
            <Search
              className="pointer-events-none absolute left-3 top-1/2 h-4 w-4 -translate-y-1/2 text-gray-400"
              aria-hidden="true"
            />
            <label htmlFor="tool-filter" className="sr-only">
              Filter utilities
            </label>
            <input
              id="tool-filter"
              type="search"
              value={query}
              onChange={(e) => setQuery(e.target.value)}
              placeholder="Filter utilities..."
              className="h-10 w-full rounded-xl border border-gray-200 bg-white pl-9 pr-3 text-sm text-gray-900 placeholder:text-gray-400 focus:border-gray-900 focus:outline-none dark:border-gray-800 dark:bg-zinc-900 dark:text-zinc-100 dark:placeholder:text-zinc-500 dark:focus:border-zinc-300"
            />
          </div>

          <nav aria-label="Utility tools" className="flex gap-2 overflow-x-auto pb-2 lg:flex-col lg:overflow-visible lg:pb-0">
            {filteredTools.length > 0 ? (
              filteredTools.map((tool) => {
                const Icon = TOOL_ICONS[tool.id];
                const active = tool.id === activeTool;
                return (
                  <button
                    key={tool.id}
                    type="button"
                    onClick={() => onSelectTool(tool.id)}
                    className={`flex h-11 items-center gap-3 rounded-xl px-3.5 text-left text-sm font-medium transition-colors whitespace-nowrap shrink-0 ${
                      active
                        ? 'bg-gray-900 text-white shadow-sm dark:bg-zinc-100 dark:text-zinc-950'
                        : 'text-gray-600 hover:bg-gray-100 hover:text-gray-900 dark:text-zinc-400 dark:hover:bg-zinc-900 dark:hover:text-zinc-100'
                    }`}
                  >
                    <Icon className="h-4 w-4 shrink-0" aria-hidden="true" />
                    <span className="truncate">{tool.shortName}</span>
                  </button>
                );
              })
            ) : (
              <div className="rounded-xl border border-gray-200 p-4 text-xs text-gray-500 dark:border-gray-800 dark:text-zinc-400">
                <p>No tools match "{query}".</p>
                <button
                  type="button"
                  onClick={() => setQuery('')}
                  className="mt-2 font-medium text-gray-900 underline underline-offset-4 dark:text-zinc-200"
                >
                  Clear filter
                </button>
              </div>
            )}
          </nav>
        </aside>

        {/* Active Utility Viewport */}
        <section aria-labelledby="active-tool-heading" className="min-w-0 space-y-6">
          <div>
            <p className="text-xs font-medium text-gray-500 dark:text-zinc-400">
              {currentDefinition.category} · {currentDefinition.executionNote}
            </p>
            <h1
              id="active-tool-heading"
              className="mt-1 font-display text-2xl font-bold tracking-tight text-gray-900 sm:text-3xl dark:text-zinc-100"
            >
              {currentDefinition.name}
            </h1>
            <p className="mt-1.5 text-sm text-gray-600 dark:text-zinc-400">
              {currentDefinition.description}
            </p>
          </div>

          {loading ? (
            <SkeletonLoader rows={5} />
          ) : (
            <div>
              {activeTool === 'json' && <JsonTool />}
              {activeTool === 'color' && <ColorTool />}
              {activeTool === 'crypto' && <CryptoTool />}
              {activeTool === 'encoder' && <EncoderTool />}
              {activeTool === 'regex' && <RegexTool />}
              {activeTool === 'layout' && <LayoutTool />}
            </div>
          )}
        </section>
      </div>
    </div>
  );
}
