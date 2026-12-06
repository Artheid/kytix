import { Moon, Sun } from 'lucide-react';
import { useToast } from './ToastProvider';

interface ThemeToggleProps {
  isDark: boolean;
  onToggle: () => void;
  compact?: boolean;
}

export function ThemeToggle({ isDark, onToggle, compact = false }: ThemeToggleProps) {
  const { showToast } = useToast();

  const handleClick = () => {
    const nextDark = !isDark;
    onToggle();
    showToast(nextDark ? 'Dark appearance enabled' : 'Light appearance enabled', 'info');
  };

  return (
    <button
      type="button"
      onClick={handleClick}
      aria-label={isDark ? 'Switch to light mode' : 'Switch to dark mode'}
      className="inline-flex h-10 items-center justify-center gap-2 rounded-xl border border-gray-200 bg-white px-3.5 text-sm font-medium text-gray-700 shadow-sm transition-all duration-150 hover:border-gray-300 hover:bg-gray-50 hover:text-gray-900 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-gray-900 whitespace-nowrap shrink-0 dark:border-gray-800 dark:bg-zinc-900 dark:text-zinc-300 dark:hover:border-gray-700 dark:hover:bg-zinc-800 dark:hover:text-zinc-100 dark:focus-visible:outline-zinc-100"
    >
      {isDark ? (
        <>
          <Sun className="h-4 w-4 shrink-0" aria-hidden="true" />
          {!compact && <span>Light mode</span>}
        </>
      ) : (
        <>
          <Moon className="h-4 w-4 shrink-0" aria-hidden="true" />
          {!compact && <span>Dark mode</span>}
        </>
      )}
    </button>
  );
}
