import { useCallback, useEffect, useState } from 'react';
import { Footer } from './components/Footer';
import { Navbar } from './components/Navbar';
import { ToastProvider } from './components/ToastProvider';
import { EcosystemPage } from './pages/EcosystemPage';
import { OverviewPage } from './pages/OverviewPage';
import { SupportPage } from './pages/SupportPage';
import { UtilitiesPage } from './pages/UtilitiesPage';
import { PageId, UTILITIES_CATALOG, UtilityId } from './types/omnikit';

function parseHash(): { page: PageId; tool: UtilityId } {
  const hash = window.location.hash.replace(/^#\/?/, '');
  const [rawPage, rawTool] = hash.split('/');
  const validPages: PageId[] = ['overview', 'utilities', 'ecosystem', 'support'];
  const page: PageId = validPages.includes(rawPage as PageId)
    ? (rawPage as PageId)
    : 'overview';
  const validTools = UTILITIES_CATALOG.map((u) => u.id);
  const tool: UtilityId = validTools.includes(rawTool as UtilityId)
    ? (rawTool as UtilityId)
    : 'json';
  return { page, tool };
}

function OmniKitShell() {
  const [initial] = useState(parseHash);
  const [activePage, setActivePage] = useState<PageId>(initial.page);
  const [activeTool, setActiveTool] = useState<UtilityId>(initial.tool);
  const [isDark, setIsDark] = useState<boolean>(() => {
    if (typeof document === 'undefined') return false;
    return document.documentElement.classList.contains('dark');
  });

  const syncTheme = useCallback((nextDark: boolean) => {
    setIsDark(nextDark);
    document.documentElement.classList.toggle('dark', nextDark);
    try {
      localStorage.setItem('omnikit-theme', nextDark ? 'dark' : 'light');
    } catch {
      // Ignore storage failures in restricted contexts
    }
  }, []);

  const toggleTheme = useCallback(() => {
    syncTheme(!isDark);
  }, [isDark, syncTheme]);

  const navigate = useCallback((page: PageId) => {
    setActivePage(page);
    window.scrollTo({ top: 0, behavior: 'smooth' });
    const nextHash = page === 'utilities' ? `#utilities/${activeTool}` : `#${page}`;
    if (window.location.hash !== nextHash) {
      window.history.replaceState(null, '', nextHash);
    }
  }, [activeTool]);

  const openUtility = useCallback((toolId: UtilityId) => {
    setActiveTool(toolId);
    setActivePage('utilities');
    window.scrollTo({ top: 0, behavior: 'smooth' });
    window.history.replaceState(null, '', `#utilities/${toolId}`);
  }, []);

  useEffect(() => {
    const onHashChange = () => {
      const parsed = parseHash();
      setActivePage(parsed.page);
      setActiveTool(parsed.tool);
    };
    window.addEventListener('hashchange', onHashChange);
    return () => window.removeEventListener('hashchange', onHashChange);
  }, []);

  return (
    <div className="flex min-h-screen flex-col bg-white text-gray-900 transition-colors duration-200 dark:bg-zinc-950 dark:text-zinc-100">
      <Navbar activePage={activePage} onNavigate={navigate} />

      <main className="flex-1">
        {activePage === 'overview' && (
          <OverviewPage
            isDark={isDark}
            onToggleTheme={toggleTheme}
            onOpenUtility={openUtility}
            onNavigate={navigate}
          />
        )}
        {activePage === 'utilities' && (
          <UtilitiesPage
            activeTool={activeTool}
            onSelectTool={openUtility}
            isDark={isDark}
            onToggleTheme={toggleTheme}
            onNavigate={navigate}
          />
        )}
        {activePage === 'ecosystem' && (
          <EcosystemPage
            isDark={isDark}
            onToggleTheme={toggleTheme}
            onNavigate={navigate}
          />
        )}
        {activePage === 'support' && (
          <SupportPage isDark={isDark} onToggleTheme={toggleTheme} />
        )}
      </main>

      <Footer isDark={isDark} onToggleTheme={toggleTheme} onNavigate={navigate} />
    </div>
  );
}

export default function App() {
  return (
    <ToastProvider>
      <OmniKitShell />
    </ToastProvider>
  );
}
