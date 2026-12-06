import { ArrowUpRight, Copy } from 'lucide-react';
import { ThemeToggle } from '../components/ThemeToggle';
import { useToast } from '../components/ToastProvider';
import { BRAND_LINKS, PageId } from '../types/omnikit';

interface EcosystemPageProps {
  isDark: boolean;
  onToggleTheme: () => void;
  onNavigate: (page: PageId) => void;
}

const PRODUCTS = [
  {
    name: 'OmniKit',
    role: 'Web Utility Workbench',
    availability: 'Web Browser · Client-side',
    description:
      'Modular developer and designer tools including JSON formatting, WCAG contrast checking, Web Crypto hashing, JWT inspection, and layout math.',
    actionLabel: 'Open Utilities',
    internalPage: 'utilities' as PageId,
  },
  {
    name: 'PleyApp',
    role: 'Artheid Store',
    availability: 'pleyapp.artheid.workers.dev',
    description:
      'Our official digital storefront distributing focused desktop, mobile, and web applications engineered by Artheid Studio.',
    actionLabel: 'Open Artheid Store',
    href: BRAND_LINKS.storeUrl,
  },
  {
    name: 'Artheid Support',
    role: 'Documentation & Help Desk',
    availability: 'support.artheid.workers.dev',
    description:
      'Central knowledge base, troubleshooting documentation, release notes, and direct user assistance across all Artheid products.',
    actionLabel: 'Visit Support Portal',
    href: BRAND_LINKS.supportUrl,
  },
];

export function EcosystemPage({ isDark, onToggleTheme, onNavigate }: EcosystemPageProps) {
  const { showToast } = useToast();

  const copyEmail = async () => {
    try {
      await navigator.clipboard.writeText(BRAND_LINKS.email);
      showToast('Copied studio email', 'success', BRAND_LINKS.email);
    } catch {
      showToast('Unable to copy email', 'error');
    }
  };

  return (
    <div className="mx-auto max-w-7xl px-4 py-12 sm:px-6 sm:py-16 lg:px-8">
      <div className="flex flex-col justify-between gap-6 border-b border-gray-200 pb-8 md:flex-row md:items-end dark:border-gray-800">
        <div className="max-w-2xl">
          <p className="text-xs font-medium text-gray-500 dark:text-zinc-400">
            Artheid Studio · Product Ecosystem
          </p>
          <h1 className="text-balance mt-3 font-display text-3xl font-bold tracking-tight text-gray-900 sm:text-4xl dark:text-zinc-100">
            Built by Artheid Studio for focused digital workflows.
          </h1>
          <p className="mt-3 text-base leading-relaxed text-gray-600 dark:text-zinc-400">
            From browser-native utilities in OmniKit to curated software releases on PleyApp, every Artheid product prioritizes clarity, speed, and zero visual clutter.
          </p>
        </div>
        <div className="shrink-0">
          <ThemeToggle isDark={isDark} onToggle={onToggleTheme} />
        </div>
      </div>

      {/* Product Directory Cards */}
      <div className="mt-10 grid gap-6 lg:grid-cols-3">
        {PRODUCTS.map((item) => (
          <div
            key={item.name}
            className="flex flex-col justify-between rounded-2xl border border-gray-200 bg-white p-6 shadow-sm transition-shadow duration-200 hover:shadow-xl dark:border-gray-800 dark:bg-zinc-900/70"
          >
            <div>
              <p className="text-xs font-medium text-gray-500 dark:text-zinc-400">
                {item.role} · {item.availability}
              </p>
              <h2 className="mt-3 font-display text-xl font-bold text-gray-900 dark:text-zinc-100">
                {item.name}
              </h2>
              <p className="mt-2.5 text-sm leading-relaxed text-gray-600 dark:text-zinc-400">
                {item.description}
              </p>
            </div>

            <div className="mt-6 border-t border-gray-200 pt-4 dark:border-gray-800">
              {item.href ? (
                <a
                  href={item.href}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-1.5 text-sm font-semibold text-gray-900 transition-opacity hover:opacity-75 dark:text-zinc-100"
                >
                  <span>{item.actionLabel}</span>
                  <ArrowUpRight className="h-4 w-4" aria-hidden="true" />
                </a>
              ) : (
                <button
                  type="button"
                  onClick={() => item.internalPage && onNavigate(item.internalPage)}
                  className="inline-flex items-center gap-1.5 text-sm font-semibold text-gray-900 transition-opacity hover:opacity-75 dark:text-zinc-100"
                >
                  <span>{item.actionLabel}</span>
                  <ArrowUpRight className="h-4 w-4" aria-hidden="true" />
                </button>
              )}
            </div>
          </div>
        ))}
      </div>

      {/* Official Channels */}
      <section className="mt-16 rounded-2xl border border-gray-200 bg-white p-6 shadow-sm sm:p-8 dark:border-gray-800 dark:bg-zinc-900/70">
        <div className="flex flex-col justify-between gap-4 border-b border-gray-200 pb-6 sm:flex-row sm:items-center dark:border-gray-800">
          <div>
            <h2 className="font-display text-xl font-bold text-gray-900 dark:text-zinc-100">
              Official Artheid Studio Channels
            </h2>
            <p className="mt-1 text-sm text-gray-600 dark:text-zinc-400">
              Follow product announcements, open-source repositories, and studio updates.
            </p>
          </div>
          <button
            type="button"
            onClick={copyEmail}
            className="inline-flex h-10 items-center gap-2 rounded-xl border border-gray-200 bg-gray-50 px-4 text-sm font-medium text-gray-800 transition-colors hover:bg-gray-100 whitespace-nowrap shrink-0 dark:border-gray-800 dark:bg-zinc-950 dark:text-zinc-200 dark:hover:bg-zinc-800"
          >
            <Copy className="h-3.5 w-3.5" aria-hidden="true" />
            <span>{BRAND_LINKS.email}</span>
          </button>
        </div>

        <div className="divide-y divide-gray-200 dark:divide-gray-800">
          {BRAND_LINKS.socials.map((social) => (
            <a
              key={social.name}
              href={social.href}
              target="_blank"
              rel="noopener noreferrer"
              className="flex items-center justify-between gap-4 py-4 transition-colors hover:text-gray-900 dark:hover:text-zinc-100"
            >
              <div>
                <p className="text-sm font-semibold text-gray-900 dark:text-zinc-100">{social.name}</p>
                <p className="mt-0.5 font-mono text-xs text-gray-500 dark:text-zinc-400">
                  {social.href}
                </p>
              </div>
              <ArrowUpRight className="h-4 w-4 shrink-0 text-gray-400" aria-hidden="true" />
            </a>
          ))}
        </div>
      </section>
    </div>
  );
}
