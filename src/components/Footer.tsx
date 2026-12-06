import { ArrowUpRight, Copy } from 'lucide-react';
import { BRAND_LINKS, PageId } from '../types/omnikit';
import { ThemeToggle } from './ThemeToggle';
import { useToast } from './ToastProvider';

interface FooterProps {
  isDark: boolean;
  onToggleTheme: () => void;
  onNavigate: (page: PageId) => void;
}

export function Footer({ isDark, onToggleTheme, onNavigate }: FooterProps) {
  const { showToast } = useToast();

  const copyEmail = async () => {
    try {
      await navigator.clipboard.writeText(BRAND_LINKS.email);
      showToast('Contact email copied', 'success', BRAND_LINKS.email);
    } catch {
      showToast('Unable to copy email', 'error');
    }
  };

  return (
    <footer className="border-t border-gray-200 bg-gray-50/70 transition-colors dark:border-gray-800 dark:bg-zinc-950">
      <div className="mx-auto max-w-7xl px-4 py-12 sm:px-6 lg:px-8">
        <div className="grid gap-10 md:grid-cols-4">
          <div className="md:col-span-2">
            <p className="font-display text-lg font-bold tracking-tight text-gray-900 dark:text-zinc-100">
              {BRAND_LINKS.product}
            </p>
            <p className="mt-2 max-w-md text-sm leading-relaxed text-gray-600 dark:text-zinc-400">
              Crafted by {BRAND_LINKS.studio}. A minimalist collection of client-side web utilities engineered for speed, privacy, and crisp typography.
            </p>
            <div className="mt-5 flex flex-wrap items-center gap-3">
              <ThemeToggle isDark={isDark} onToggle={onToggleTheme} />
              <button
                type="button"
                onClick={copyEmail}
                className="inline-flex h-10 items-center gap-2 rounded-xl border border-gray-200 bg-white px-3.5 text-sm font-medium text-gray-700 shadow-sm transition-colors hover:border-gray-300 hover:text-gray-900 whitespace-nowrap shrink-0 dark:border-gray-800 dark:bg-zinc-900 dark:text-zinc-300 dark:hover:border-gray-700 dark:hover:text-zinc-100"
              >
                <Copy className="h-3.5 w-3.5" aria-hidden="true" />
                <span>{BRAND_LINKS.email}</span>
              </button>
            </div>
          </div>

          <div>
            <p className="text-sm font-semibold text-gray-900 dark:text-zinc-100">Platform</p>
            <ul className="mt-3 space-y-2.5 text-sm text-gray-600 dark:text-zinc-400">
              <li>
                <button
                  type="button"
                  onClick={() => onNavigate('overview')}
                  className="transition-colors hover:text-gray-900 dark:hover:text-zinc-100"
                >
                  Overview
                </button>
              </li>
              <li>
                <button
                  type="button"
                  onClick={() => onNavigate('utilities')}
                  className="transition-colors hover:text-gray-900 dark:hover:text-zinc-100"
                >
                  Utilities Workbench
                </button>
              </li>
              <li>
                <button
                  type="button"
                  onClick={() => onNavigate('ecosystem')}
                  className="transition-colors hover:text-gray-900 dark:hover:text-zinc-100"
                >
                  Artheid Ecosystem
                </button>
              </li>
              <li>
                <button
                  type="button"
                  onClick={() => onNavigate('support')}
                  className="transition-colors hover:text-gray-900 dark:hover:text-zinc-100"
                >
                  Support & Contact
                </button>
              </li>
            </ul>
          </div>

          <div>
            <p className="text-sm font-semibold text-gray-900 dark:text-zinc-100">Artheid Network</p>
            <ul className="mt-3 space-y-2.5 text-sm text-gray-600 dark:text-zinc-400">
              <li>
                <a
                  href={BRAND_LINKS.storeUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-1 transition-colors hover:text-gray-900 dark:hover:text-zinc-100"
                >
                  <span>Artheid Store (PleyApp)</span>
                  <ArrowUpRight className="h-3.5 w-3.5" aria-hidden="true" />
                </a>
              </li>
              <li>
                <a
                  href={BRAND_LINKS.supportUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-1 transition-colors hover:text-gray-900 dark:hover:text-zinc-100"
                >
                  <span>Support Portal</span>
                  <ArrowUpRight className="h-3.5 w-3.5" aria-hidden="true" />
                </a>
              </li>
              {BRAND_LINKS.socials.map((social) => (
                <li key={social.name}>
                  <a
                    href={social.href}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center gap-1 transition-colors hover:text-gray-900 dark:hover:text-zinc-100"
                  >
                    <span>{social.name}</span>
                    <ArrowUpRight className="h-3.5 w-3.5" aria-hidden="true" />
                  </a>
                </li>
              ))}
            </ul>
          </div>
        </div>

        <div className="mt-10 flex flex-col items-start justify-between gap-4 border-t border-gray-200 pt-6 text-xs text-gray-500 sm:flex-row sm:items-center dark:border-gray-800 dark:text-zinc-500">
          <p>© {new Date().getFullYear()} {BRAND_LINKS.studio}. All rights reserved.</p>
          <p>OmniKit runs 100% locally in your browser · Zero telemetry</p>
        </div>
      </div>
    </footer>
  );
}
