import React, { useState } from 'react';
import { NCSMenuIcon, NCSThemeIcon } from '@ncs-ui';

export type AppPage = 'overview' | 'components' | 'docs' | 'playground' | 'motion';

interface TopNavProps {
  currentPage: AppPage;
  onNavigate: (page: AppPage) => void;
  isDark: boolean;
  onToggleTheme: () => void;
}

const NAV_ITEMS: { id: AppPage; label: string }[] = [
  { id: 'overview', label: '首页' },
  { id: 'components', label: '组件' },
  { id: 'docs', label: '文档' },
  { id: 'playground', label: '演练场' },
  { id: 'motion', label: '动效' },
];

export const TopNav: React.FC<TopNavProps> = ({
  currentPage,
  onNavigate,
  isDark,
  onToggleTheme,
}) => {
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);

  const handleSelectPage = (page: AppPage) => {
    setMobileMenuOpen(false);
    onNavigate(page);
  };

  return (
    <header className="sticky top-0 z-40 bg-white/95 dark:bg-neutral-950/95 backdrop-blur border-b border-slate-200 dark:border-neutral-800">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 h-14 flex items-center justify-between gap-8">
        <button
          type="button"
          onClick={() => handleSelectPage('overview')}
          className="text-base font-extrabold tracking-tight text-slate-900 dark:text-white whitespace-nowrap shrink-0 cursor-pointer"
        >
          XinShiUI
        </button>

        <nav className="hidden sm:flex items-center gap-6" aria-label="主导航">
          {NAV_ITEMS.map((item) => {
            const active = currentPage === item.id;
            return (
              <button
                key={item.id}
                type="button"
                onClick={() => handleSelectPage(item.id)}
                className={`py-1.5 text-sm font-medium transition-colors whitespace-nowrap shrink-0 border-b-2 cursor-pointer ${
                  active
                    ? 'border-sky-500 text-slate-900 dark:text-white'
                    : 'border-transparent text-slate-500 hover:text-slate-900 dark:text-slate-400 dark:hover:text-white'
                }`}
              >
                {item.label}
              </button>
            );
          })}
        </nav>

        <div className="flex items-center gap-2 shrink-0">
          <button
            type="button"
            onClick={onToggleTheme}
            className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-lg border border-slate-200 dark:border-neutral-800 bg-slate-50 dark:bg-neutral-900 text-xs font-medium text-slate-700 dark:text-slate-200 hover:bg-slate-100 dark:hover:bg-neutral-800 transition-colors whitespace-nowrap shrink-0 cursor-pointer"
            aria-label={isDark ? '切换浅色模式' : '切换深色模式'}
          >
            <NCSThemeIcon isDark={isDark} size={15} />
            <span>{isDark ? '浅色' : '深色'}</span>
          </button>

          <button
            type="button"
            onClick={() => setMobileMenuOpen((v) => !v)}
            className="sm:hidden inline-flex items-center justify-center w-8 h-8 rounded-lg border border-slate-200 dark:border-neutral-800 text-slate-600 dark:text-slate-300 hover:bg-slate-100 dark:hover:bg-neutral-800 transition-colors cursor-pointer"
            aria-label="打开菜单"
          >
            <NCSMenuIcon isOpen={mobileMenuOpen} size={16} />
          </button>
        </div>
      </div>

      {mobileMenuOpen && (
        <nav
          className="sm:hidden border-t border-slate-200 dark:border-neutral-800 bg-white dark:bg-neutral-950 px-4 py-2 flex items-center gap-2 overflow-x-auto no-scrollbar"
          aria-label="移动端导航"
        >
          {NAV_ITEMS.map((item) => {
            const active = currentPage === item.id;
            return (
              <button
                key={item.id}
                type="button"
                onClick={() => handleSelectPage(item.id)}
                className={`px-3 py-1.5 rounded-lg text-xs font-medium whitespace-nowrap shrink-0 transition-colors cursor-pointer ${
                  active
                    ? 'bg-sky-500 text-white'
                    : 'text-slate-600 dark:text-slate-300 hover:bg-slate-100 dark:hover:bg-neutral-900'
                }`}
              >
                {item.label}
              </button>
            );
          })}
        </nav>
      )}
    </header>
  );
};
