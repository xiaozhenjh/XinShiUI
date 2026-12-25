import React, { useCallback, useEffect, useState } from 'react';
import { AppPage, TopNav } from './components/TopNav';
import { OverviewPage } from './pages/OverviewPage';
import { ComponentsPage } from './pages/ComponentsPage';
import { DocsPage } from './pages/DocsPage';
import { PlaygroundPage } from './pages/PlaygroundPage';
import { MotionPage } from './pages/MotionPage';
import { getComponentSpec } from './data/componentsRegistry';

interface RouteState {
  page: AppPage;
  docPath: string;
}

function parseRouteFromLocation(pathname: string): RouteState {
  const normalized = pathname.replace(/\/+$/, '') || '/';
  if (normalized === '/doc' || normalized.startsWith('/doc/')) {
    return { page: 'docs', docPath: normalized };
  }
  if (normalized === '/components' || normalized.startsWith('/components/')) {
    return { page: 'components', docPath: '/doc' };
  }
  if (normalized === '/playground') {
    return { page: 'playground', docPath: '/doc' };
  }
  if (normalized === '/motion') {
    return { page: 'motion', docPath: '/doc' };
  }
  return { page: 'overview', docPath: '/doc' };
}

function pageToPathname(page: AppPage): string {
  switch (page) {
    case 'components':
      return '/components';
    case 'docs':
      return '/doc';
    case 'playground':
      return '/playground';
    case 'motion':
      return '/motion';
    case 'overview':
    default:
      return '/';
  }
}

export function App() {
  const [route, setRoute] = useState<RouteState>(() =>
    parseRouteFromLocation(window.location.pathname)
  );
  const [selectedComponentId, setSelectedComponentId] = useState<string>('NCSButton');
  const [playgroundInitialCode, setPlaygroundInitialCode] = useState<string | undefined>(undefined);
  const [isDark, setIsDark] = useState<boolean>(false);

  useEffect(() => {
    document.documentElement.classList.toggle('dark', isDark);
  }, [isDark]);

  useEffect(() => {
    const handlePopState = () => {
      setRoute(parseRouteFromLocation(window.location.pathname));
    };
    window.addEventListener('popstate', handlePopState);
    return () => window.removeEventListener('popstate', handlePopState);
  }, []);

  const scrollToTop = () => {
    window.scrollTo({ top: 0, behavior: 'auto' });
  };

  const navigatePath = useCallback((targetPath: string) => {
    const [pathOnly, hash] = targetPath.split('#');
    const nextRoute = parseRouteFromLocation(pathOnly);
    if (window.location.pathname !== pathOnly || (hash && window.location.hash !== `#${hash}`)) {
      window.history.pushState(null, '', targetPath);
    }
    setRoute(nextRoute);
    if (hash) {
      window.requestAnimationFrame(() => {
        const el = document.getElementById(hash);
        if (el) {
          el.scrollIntoView({ behavior: 'smooth', block: 'start' });
        }
      });
    } else {
      scrollToTop();
    }
  }, []);

  const handleNavigate = useCallback(
    (page: AppPage) => {
      navigatePath(pageToPathname(page));
    },
    [navigatePath]
  );

  const handleOpenDoc = useCallback(
    (docPath: string) => {
      navigatePath(docPath);
    },
    [navigatePath]
  );

  const handleOpenInPlayground = (componentId: string) => {
    const spec = getComponentSpec(componentId);
    const rawSnippet = spec
      .generateCode(spec.defaultProps)
      .replace(/^import[\s\S]*?;\n\n/, '');
    const needsTrigger = componentId === 'NCSModal' || componentId === 'NCSConfirmDialog';
    const bodyJsx = needsTrigger
      ? `<>\n      <NCSButton onClick={() => setIsOpen(true)}>打开</NCSButton>\n      ${rawSnippet.replace(/\n/g, '\n      ')}\n    </>`
      : rawSnippet.replace(/\n/g, '\n    ');

    const wrapped = `import { useState } from 'react';
import { ${spec.name} } from '@xinshisoft/ui';

export default function App() {
  const [value, setValue] = useState(50);
  const [enabled, setEnabled] = useState(true);
  const [checked, setChecked] = useState(true);
  const [count, setCount] = useState(4);
  const [mode, setMode] = useState('auto');
  const [lang, setLang] = useState('zh-CN');
  const [activeTab, setActiveTab] = useState('general');
  const [isOpen, setIsOpen] = useState(${componentId === 'NCSAnimatedPanel' ? 'true' : 'false'});
  const onClose = () => setIsOpen(false);
  const onConfirm = () => setIsOpen(false);
  const onCancel = () => setIsOpen(false);

  return (
    ${bodyJsx}
  );
}`;
    setSelectedComponentId(componentId);
    setPlaygroundInitialCode(wrapped);
    navigatePath('/playground');
  };

  return (
    <div className="min-h-screen flex flex-col bg-slate-50 dark:bg-neutral-950 text-slate-900 dark:text-slate-100">
      <TopNav
        currentPage={route.page}
        onNavigate={handleNavigate}
        isDark={isDark}
        onToggleTheme={() => setIsDark((prev) => !prev)}
      />

      <div className="flex-1">
        {route.page === 'overview' && (
          <OverviewPage onNavigate={handleNavigate} onOpenDoc={handleOpenDoc} />
        )}
        {route.page === 'components' && (
          <ComponentsPage
            selectedId={selectedComponentId}
            onSelectId={setSelectedComponentId}
            onOpenInPlayground={handleOpenInPlayground}
            onOpenDoc={handleOpenDoc}
          />
        )}
        {route.page === 'docs' && (
          <DocsPage
            docPath={route.docPath}
            onNavigateDoc={handleOpenDoc}
            onOpenInPlayground={handleOpenInPlayground}
          />
        )}
        {route.page === 'playground' && (
          <PlaygroundPage initialCode={playgroundInitialCode} />
        )}
        {route.page === 'motion' && <MotionPage />}
      </div>
    </div>
  );
}

export default App;
