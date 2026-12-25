import React, { useState } from 'react';
import {
  CATEGORY_LABELS,
  COMPONENT_REGISTRY,
  ComponentCategory,
} from '../data/componentsRegistry';
import { ComponentStage } from '../components/ComponentStage';

interface ComponentsPageProps {
  selectedId: string;
  onSelectId: (id: string) => void;
  onOpenInPlayground: (id: string) => void;
  onOpenDoc: (path: string) => void;
}

const CATEGORIES: ComponentCategory[] = ['buttons', 'forms', 'layout', 'feedback', 'overlay'];

export const ComponentsPage: React.FC<ComponentsPageProps> = ({
  selectedId,
  onSelectId,
  onOpenInPlayground,
  onOpenDoc,
}) => {
  const [activeCategory, setActiveCategory] = useState<'all' | ComponentCategory>('all');

  const visibleComponents =
    activeCategory === 'all'
      ? COMPONENT_REGISTRY
      : COMPONENT_REGISTRY.filter((c) => c.category === activeCategory);

  const handleInspectComponent = (id: string) => {
    onSelectId(id);
    onOpenDoc(`/doc/components/${id}`);
  };

  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 py-8">
      <div className="flex flex-col lg:flex-row gap-8">
        {/* Desktop Sidebar */}
        <aside className="hidden lg:block w-60 shrink-0">
          <div className="sticky top-20 space-y-5 max-h-[calc(100vh-6rem)] overflow-y-auto custom-scrollbar pr-2">
            {CATEGORIES.map((cat) => {
              const items = COMPONENT_REGISTRY.filter((c) => c.category === cat);
              return (
                <div key={cat} className="space-y-1">
                  <div className="px-2.5 text-xs font-semibold text-slate-400 dark:text-slate-500">
                    {CATEGORY_LABELS[cat]}
                  </div>
                  <div className="space-y-0.5">
                    {items.map((item) => {
                      const active = item.id === selectedId;
                      return (
                        <button
                          key={item.id}
                          type="button"
                          onClick={() => handleInspectComponent(item.id)}
                          className={`w-full text-left px-2.5 py-1.5 rounded-lg font-mono text-xs transition-colors cursor-pointer ${
                            active
                              ? 'bg-sky-50 dark:bg-sky-950/40 text-sky-600 dark:text-sky-400 font-semibold'
                              : 'text-slate-600 dark:text-slate-400 hover:bg-slate-100 dark:hover:bg-neutral-900 hover:text-slate-900 dark:hover:text-white'
                          }`}
                        >
                          {item.name}
                        </button>
                      );
                    })}
                  </div>
                </div>
              );
            })}
          </div>
        </aside>

        {/* Main Viewport */}
        <main className="flex-1 min-w-0">
          <div className="space-y-6">
            <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 pb-5 border-b border-slate-200 dark:border-neutral-800">
              <h1 className="text-2xl font-extrabold text-slate-900 dark:text-white tracking-tight">
                组件列表
              </h1>
              <div className="flex items-center gap-1.5 overflow-x-auto no-scrollbar">
                {(['all', ...CATEGORIES] as const).map((cat) => {
                  const active = activeCategory === cat;
                  const label = cat === 'all' ? '全部' : CATEGORY_LABELS[cat];
                  return (
                    <button
                      key={cat}
                      type="button"
                      onClick={() => setActiveCategory(cat)}
                      className={`px-3 py-1.5 rounded-lg text-xs font-medium transition-colors whitespace-nowrap shrink-0 cursor-pointer ${
                        active
                          ? 'bg-sky-500 text-white'
                          : 'bg-white dark:bg-neutral-900 border border-slate-200 dark:border-neutral-800 text-slate-600 dark:text-slate-300 hover:bg-slate-100 dark:hover:bg-neutral-800'
                      }`}
                    >
                      {label}
                    </button>
                  );
                })}
              </div>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-5">
              {visibleComponents.map((item) => (
                <div
                  key={item.id}
                  className="rounded-2xl border border-slate-200 dark:border-neutral-800 bg-white dark:bg-neutral-900 flex flex-col"
                >
                  <div className="px-4 py-3 border-b border-slate-100 dark:border-neutral-800 flex items-center justify-between gap-2">
                    <a
                      href={`/doc/components/${item.id}`}
                      onClick={(e) => {
                        if (!e.metaKey && !e.ctrlKey && !e.shiftKey && e.button === 0) {
                          e.preventDefault();
                          handleInspectComponent(item.id);
                        }
                      }}
                      className="font-mono text-xs font-semibold text-slate-800 dark:text-slate-100 hover:text-sky-600 dark:hover:text-sky-400 transition-colors truncate"
                    >
                      {item.name}
                    </a>
                    <div className="flex items-center gap-1 shrink-0">
                      <a
                        href={`/doc/components/${item.id}`}
                        onClick={(e) => {
                          if (!e.metaKey && !e.ctrlKey && !e.shiftKey && e.button === 0) {
                            e.preventDefault();
                            handleInspectComponent(item.id);
                          }
                        }}
                        className="px-2 py-1 rounded-md text-xs font-medium text-slate-500 hover:text-slate-900 dark:text-slate-400 dark:hover:text-white hover:bg-slate-100 dark:hover:bg-neutral-800 transition-colors whitespace-nowrap shrink-0"
                      >
                        文档
                      </a>
                      <button
                        type="button"
                        onClick={() => onOpenInPlayground(item.id)}
                        className="px-2 py-1 rounded-md text-xs font-medium text-sky-600 dark:text-sky-400 hover:bg-sky-50 dark:hover:bg-sky-950/30 transition-colors whitespace-nowrap shrink-0 cursor-pointer"
                      >
                        试写
                      </button>
                    </div>
                  </div>
                  <div className="p-6 flex-1 flex items-center justify-center min-h-[160px]">
                    <ComponentStage componentId={item.id} propsState={item.defaultProps} />
                  </div>
                </div>
              ))}
            </div>
          </div>
        </main>
      </div>
    </div>
  );
};
