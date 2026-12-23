import React, { useEffect, useState } from 'react';
import { AppPage, TopNav } from './components/TopNav';
import { OverviewPage } from './pages/OverviewPage';
import { ComponentsPage } from './pages/ComponentsPage';
import { PlaygroundPage } from './pages/PlaygroundPage';
import { MotionPage } from './pages/MotionPage';
import { getComponentSpec } from './data/componentsRegistry';

export function App() {
  const [currentPage, setCurrentPage] = useState<AppPage>('overview');
  const [selectedComponentId, setSelectedComponentId] = useState<string>('NCSButton');
  const [playgroundInitialCode, setPlaygroundInitialCode] = useState<string | undefined>(undefined);
  const [isDark, setIsDark] = useState<boolean>(false);

  useEffect(() => {
    document.documentElement.classList.toggle('dark', isDark);
  }, [isDark]);

  const scrollToTop = () => {
    window.scrollTo({ top: 0, behavior: 'auto' });
  };

  const handleNavigate = (page: AppPage) => {
    setCurrentPage(page);
    scrollToTop();
  };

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
import { ${spec.name} } from '@xinshi-ui';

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
    setCurrentPage('playground');
    scrollToTop();
  };

  return (
    <div className="min-h-screen flex flex-col bg-slate-50 dark:bg-neutral-950 text-slate-900 dark:text-slate-100">
      <TopNav
        currentPage={currentPage}
        onNavigate={handleNavigate}
        isDark={isDark}
        onToggleTheme={() => setIsDark((prev) => !prev)}
      />

      <div className="flex-1">
        {currentPage === 'overview' && <OverviewPage onNavigate={handleNavigate} />}
        {currentPage === 'components' && (
          <ComponentsPage
            selectedId={selectedComponentId}
            onSelectId={setSelectedComponentId}
            onOpenInPlayground={handleOpenInPlayground}
          />
        )}
        {currentPage === 'playground' && (
          <PlaygroundPage initialCode={playgroundInitialCode} />
        )}
        {currentPage === 'motion' && <MotionPage />}
      </div>
    </div>
  );
}

export default App;
