import { ArrowRight, ArrowUpRight, Braces, KeyRound, Palette, Regex, Ruler, ShieldCheck } from 'lucide-react';
import { ThemeToggle } from '../components/ThemeToggle';
import { BRAND_LINKS, PageId, UTILITIES_CATALOG, UtilityId } from '../types/omnikit';

interface OverviewPageProps {
  isDark: boolean;
  onToggleTheme: () => void;
  onOpenUtility: (toolId: UtilityId) => void;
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

export function OverviewPage({
  isDark,
  onToggleTheme,
  onOpenUtility,
  onNavigate,
}: OverviewPageProps) {
  return (
    <div className="mx-auto max-w-7xl px-4 py-12 sm:px-6 sm:py-16 lg:px-8">
      {/* Hero Section */}
      <section className="mx-auto max-w-4xl text-center">
        <p className="text-xs font-medium tracking-wide text-gray-500 dark:text-zinc-400">
          Artheid Studio · Client-side Web Utility Suite
        </p>
        <h1 className="text-balance font-display mt-4 text-4xl font-bold tracking-tight text-gray-900 sm:text-5xl lg:text-6xl dark:text-zinc-100">
          Precision web utilities, engineered for zero latency.
        </h1>
        <p className="mx-auto mt-5 max-w-2xl text-base leading-relaxed text-gray-600 sm:text-lg dark:text-zinc-400">
          OmniKit brings formatting, WCAG contrast auditing, Web Crypto hashing, JWT inspection, and CSS layout math into one clean workspace that executes entirely in your browser.
        </p>

        <div className="mt-8 flex flex-wrap items-center justify-center gap-3">
          <button
            type="button"
            onClick={() => onOpenUtility('json')}
            className="inline-flex h-11 items-center gap-2 rounded-xl bg-gray-900 px-6 text-sm font-medium text-white shadow-sm transition-all duration-150 hover:bg-gray-800 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-gray-900 whitespace-nowrap shrink-0 dark:bg-zinc-100 dark:text-zinc-950 dark:hover:bg-zinc-200 dark:focus-visible:outline-zinc-100"
          >
            <span>Open Utilities Workbench</span>
            <ArrowRight className="h-4 w-4" aria-hidden="true" />
          </button>

          <button
            type="button"
            onClick={() => onNavigate('ecosystem')}
            className="inline-flex h-11 items-center gap-2 rounded-xl border border-gray-200 bg-white px-5 text-sm font-medium text-gray-700 shadow-sm transition-all duration-150 hover:border-gray-300 hover:bg-gray-50 hover:text-gray-900 whitespace-nowrap shrink-0 dark:border-gray-800 dark:bg-zinc-900 dark:text-zinc-300 dark:hover:border-gray-700 dark:hover:bg-zinc-800 dark:hover:text-zinc-100"
          >
            <span>Explore Artheid Ecosystem</span>
          </button>

          <ThemeToggle isDark={isDark} onToggle={onToggleTheme} />
        </div>
      </section>

      {/* Six-Tool Bento Grid */}
      <section aria-labelledby="utilities-grid-heading" className="mt-16 sm:mt-20">
        <div className="flex flex-col justify-between gap-3 border-b border-gray-200 pb-5 sm:flex-row sm:items-end dark:border-gray-800">
          <div>
            <h2 id="utilities-grid-heading" className="font-display text-2xl font-bold tracking-tight text-gray-900 dark:text-zinc-100">
              Modular Utility Suite
            </h2>
            <p className="mt-1 text-sm text-gray-600 dark:text-zinc-400">
              Select any instrument below to launch it immediately in the workbench.
            </p>
          </div>
          <p className="font-mono text-xs tabular-nums text-gray-500 dark:text-zinc-400">
            6 active utilities · 0 external API calls
          </p>
        </div>

        <div className="mt-8 grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
          {UTILITIES_CATALOG.map((tool) => {
            const Icon = TOOL_ICONS[tool.id];
            return (
              <button
                key={tool.id}
                type="button"
                onClick={() => onOpenUtility(tool.id)}
                className="group flex flex-col justify-between rounded-2xl border border-gray-200 bg-white p-6 text-left shadow-sm transition-all duration-200 hover:-translate-y-0.5 hover:border-gray-300 hover:shadow-xl focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-gray-900 dark:border-gray-800 dark:bg-zinc-900/70 dark:hover:border-gray-700 dark:focus-visible:outline-zinc-100"
              >
                <div>
                  <div className="flex items-center justify-between gap-3">
                    <span className="text-xs font-medium text-gray-500 dark:text-zinc-400">
                      {tool.category} · {tool.executionNote}
                    </span>
                    <Icon
                      className="h-5 w-5 shrink-0 text-gray-400 transition-colors group-hover:text-gray-900 dark:text-zinc-500 dark:group-hover:text-zinc-100"
                      aria-hidden="true"
                    />
                  </div>
                  <h3 className="mt-4 font-display text-lg font-semibold text-gray-900 dark:text-zinc-100">
                    {tool.name}
                  </h3>
                  <p className="mt-2 text-sm leading-relaxed text-gray-600 dark:text-zinc-400">
                    {tool.description}
                  </p>
                </div>

                <div className="mt-6 flex items-center gap-1.5 text-xs font-semibold text-gray-900 dark:text-zinc-200">
                  <span>Launch tool</span>
                  <ArrowRight
                    className="h-3.5 w-3.5 transition-transform duration-150 group-hover:translate-x-0.5"
                    aria-hidden="true"
                  />
                </div>
              </button>
            );
          })}
        </div>
      </section>

      {/* Architectural Standards */}
      <section className="mt-20 border-t border-gray-200 pt-14 dark:border-gray-800">
        <div className="grid gap-10 md:grid-cols-3">
          <div>
            <h3 className="font-display text-base font-semibold text-gray-900 dark:text-zinc-100">
              01. Client-Side Privacy
            </h3>
            <p className="mt-2 text-sm leading-relaxed text-gray-600 dark:text-zinc-400">
              Payloads, tokens, and cryptographic hashes never leave browser memory. Inspect production JSON or JWTs safely offline.
            </p>
          </div>
          <div>
            <h3 className="font-display text-base font-semibold text-gray-900 dark:text-zinc-100">
              02. Adaptive Contrast
            </h3>
            <p className="mt-2 text-sm leading-relaxed text-gray-600 dark:text-zinc-400">
              Engineered for effortless readability in both crisp daylight and dark studio mode using explicit surface and ink pairing.
            </p>
          </div>
          <div>
            <h3 className="font-display text-base font-semibold text-gray-900 dark:text-zinc-100">
              03. Artheid Ecosystem
            </h3>
            <p className="mt-2 text-sm leading-relaxed text-gray-600 dark:text-zinc-400">
              Built alongside{' '}
              <a
                href={BRAND_LINKS.storeUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="font-medium text-gray-900 underline underline-offset-4 hover:opacity-75 dark:text-zinc-100"
              >
                PleyApp
              </a>{' '}
              and backed by dedicated{' '}
              <a
                href={BRAND_LINKS.supportUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="font-medium text-gray-900 underline underline-offset-4 hover:opacity-75 dark:text-zinc-100"
              >
                Artheid Support
              </a>
              .
            </p>
          </div>
        </div>
      </section>

      {/* Sister App Banner */}
      <section className="mt-16 rounded-2xl border border-gray-200 bg-gray-50/80 p-8 shadow-sm sm:p-10 dark:border-gray-800 dark:bg-zinc-900/60">
        <div className="flex flex-col justify-between gap-6 lg:flex-row lg:items-center">
          <div className="max-w-2xl">
            <p className="text-xs font-medium text-gray-500 dark:text-zinc-400">
              Artheid Studio · Sister Platform
            </p>
            <h2 className="mt-2 font-display text-2xl font-bold tracking-tight text-gray-900 dark:text-zinc-100">
              Discover Artheid Store — PleyApp
            </h2>
            <p className="mt-2 text-sm leading-relaxed text-gray-600 dark:text-zinc-400">
              Browse curated apps, lightweight utilities, and digital releases built by Artheid Studio inside our dedicated storefront.
            </p>
          </div>
          <div className="flex flex-wrap items-center gap-3 shrink-0">
            <a
              href={BRAND_LINKS.storeUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex h-11 items-center gap-2 rounded-xl bg-gray-900 px-5 text-sm font-medium text-white shadow-sm transition-colors hover:bg-gray-800 whitespace-nowrap shrink-0 dark:bg-zinc-100 dark:text-zinc-950 dark:hover:bg-zinc-200"
            >
              <span>Visit PleyApp</span>
              <ArrowUpRight className="h-4 w-4" aria-hidden="true" />
            </a>
            <a
              href={BRAND_LINKS.supportUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex h-11 items-center gap-2 rounded-xl border border-gray-200 bg-white px-5 text-sm font-medium text-gray-700 shadow-sm transition-colors hover:bg-gray-50 whitespace-nowrap shrink-0 dark:border-gray-800 dark:bg-zinc-950 dark:text-zinc-200 dark:hover:bg-zinc-900"
            >
              <span>Support Center</span>
              <ArrowUpRight className="h-4 w-4" aria-hidden="true" />
            </a>
          </div>
        </div>
      </section>
    </div>
  );
}
