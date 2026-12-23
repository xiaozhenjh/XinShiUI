import React, { useState } from 'react';
import { LayoutGrid, List, Play } from 'lucide-react';
import { NCSButton } from '@ncs-ui';
import {
  CATEGORY_LABELS,
  COMPONENT_REGISTRY,
  ComponentCategory,
  getComponentSpec,
} from '../data/componentsRegistry';
import { ComponentStage } from '../components/ComponentStage';
import { CodeBlock } from '../components/CodeBlock';

interface ComponentsPageProps {
  selectedId: string;
  onSelectId: (id: string) => void;
  onOpenInPlayground: (id: string) => void;
}

const CATEGORIES: ComponentCategory[] = ['buttons', 'forms', 'layout', 'feedback', 'overlay'];

export const ComponentsPage: React.FC<ComponentsPageProps> = ({
  selectedId,
  onSelectId,
  onOpenInPlayground,
}) => {
  const [viewMode, setViewMode] = useState<'grid' | 'detail'>('grid');
  const [activeCategory, setActiveCategory] = useState<'all' | ComponentCategory>('all');

  const spec = getComponentSpec(selectedId);
  const code = spec.generateCode(spec.defaultProps);

  const visibleComponents =
    activeCategory === 'all'
      ? COMPONENT_REGISTRY
      : COMPONENT_REGISTRY.filter((c) => c.category === activeCategory);

  const handleInspectComponent = (id: string) => {
    onSelectId(id);
    setViewMode('detail');
    window.scrollTo({ top: 0, behavior: 'auto' });
  };

  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 py-8">
      <div className="flex flex-col lg:flex-row gap-8">
        {/* Mobile Selector */}
        <div className="lg:hidden space-y-3">
          <div className="flex items-center justify-between gap-3">
            <div className="flex items-center gap-1.5 overflow-x-auto no-scrollbar">
              <button
                type="button"
                onClick={() => setViewMode('grid')}
                className={`inline-flex items-center gap-1.5 px-3 py-1.5 rounded-lg text-xs font-medium whitespace-nowrap shrink-0 cursor-pointer ${
                  viewMode === 'grid'
                    ? 'bg-sky-500 text-white'
                    : 'bg-white dark:bg-neutral-900 border border-slate-200 dark:border-neutral-800 text-slate-600 dark:text-slate-300'
                }`}
              >
                <LayoutGrid className="w-3.5 h-3.5" />
                <span>全部组件</span>
              </button>
              <button
                type="button"
                onClick={() => setViewMode('detail')}
                className={`inline-flex items-center gap-1.5 px-3 py-1.5 rounded-lg text-xs font-medium whitespace-nowrap shrink-0 cursor-pointer ${
                  viewMode === 'detail'
                    ? 'bg-sky-500 text-white'
                    : 'bg-white dark:bg-neutral-900 border border-slate-200 dark:border-neutral-800 text-slate-600 dark:text-slate-300'
                }`}
              >
                <List className="w-3.5 h-3.5" />
                <span>文档详情</span>
              </button>
            </div>
          </div>

          {viewMode === 'detail' && (
            <div className="flex items-center gap-1.5 overflow-x-auto no-scrollbar pb-1">
              {COMPONENT_REGISTRY.map((item) => {
                const active = item.id === spec.id;
                return (
                  <button
                    key={item.id}
                    type="button"
                    onClick={() => onSelectId(item.id)}
                    className={`px-3 py-1.5 rounded-lg text-xs font-mono font-medium transition-colors whitespace-nowrap shrink-0 cursor-pointer ${
                      active
                        ? 'bg-sky-500 text-white'
                        : 'bg-white dark:bg-neutral-900 border border-slate-200 dark:border-neutral-800 text-slate-600 dark:text-slate-300'
                    }`}
                  >
                    {item.name}
                  </button>
                );
              })}
            </div>
          )}
        </div>

        {/* Desktop Sidebar */}
        <aside className="hidden lg:block w-60 shrink-0">
          <div className="sticky top-20 space-y-5 max-h-[calc(100vh-6rem)] overflow-y-auto custom-scrollbar pr-2">
            <button
              type="button"
              onClick={() => setViewMode('grid')}
              className={`w-full flex items-center gap-2 px-2.5 py-2 rounded-lg text-xs font-semibold transition-colors cursor-pointer ${
                viewMode === 'grid'
                  ? 'bg-sky-50 dark:bg-sky-950/40 text-sky-600 dark:text-sky-400'
                  : 'text-slate-700 dark:text-slate-300 hover:bg-slate-100 dark:hover:bg-neutral-900'
              }`}
            >
              <LayoutGrid className="w-3.5 h-3.5" />
              <span>全部组件</span>
            </button>

            {CATEGORIES.map((cat) => {
              const items = COMPONENT_REGISTRY.filter((c) => c.category === cat);
              return (
                <div key={cat} className="space-y-1">
                  <div className="px-2.5 text-xs font-semibold text-slate-400 dark:text-slate-500">
                    {CATEGORY_LABELS[cat]}
                  </div>
                  <div className="space-y-0.5">
                    {items.map((item) => {
                      const active = viewMode === 'detail' && item.id === spec.id;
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
          {viewMode === 'grid' ? (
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
                      <button
                        type="button"
                        onClick={() => handleInspectComponent(item.id)}
                        className="font-mono text-xs font-semibold text-slate-800 dark:text-slate-100 hover:text-sky-600 dark:hover:text-sky-400 transition-colors truncate cursor-pointer"
                      >
                        {item.name}
                      </button>
                      <div className="flex items-center gap-1 shrink-0">
                        <button
                          type="button"
                          onClick={() => handleInspectComponent(item.id)}
                          className="px-2 py-1 rounded-md text-xs font-medium text-slate-500 hover:text-slate-900 dark:text-slate-400 dark:hover:text-white hover:bg-slate-100 dark:hover:bg-neutral-800 transition-colors whitespace-nowrap shrink-0 cursor-pointer"
                        >
                          文档
                        </button>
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
          ) : (
            <div className="space-y-8">
              <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 pb-6 border-b border-slate-200 dark:border-neutral-800">
                <div className="space-y-1.5">
                  <h1 className="text-2xl sm:text-3xl font-extrabold text-slate-900 dark:text-white font-mono tracking-tight">
                    {spec.name}
                  </h1>
                  <p className="text-sm text-slate-600 dark:text-slate-400">
                    {spec.summary}
                  </p>
                </div>

                <NCSButton
                  size="sm"
                  icon={<Play className="w-3.5 h-3.5" />}
                  onClick={() => onOpenInPlayground(spec.id)}
                  className="whitespace-nowrap shrink-0 self-start sm:self-center"
                >
                  在演练场编写
                </NCSButton>
              </div>

              <section className="space-y-3">
                <h2 className="text-sm font-bold text-slate-900 dark:text-white">
                  交互预览
                </h2>
                <div className="p-8 sm:p-12 rounded-2xl border border-slate-200 dark:border-neutral-800 bg-white dark:bg-neutral-900 flex items-center justify-center min-h-[220px]">
                  <ComponentStage componentId={spec.id} propsState={spec.defaultProps} />
                </div>
              </section>

              <section className="space-y-3">
                <h2 className="text-sm font-bold text-slate-900 dark:text-white">
                  调用示例
                </h2>
                <CodeBlock code={code} title={`${spec.name}.tsx`} />
              </section>

              <section className="space-y-3">
                <h2 className="text-sm font-bold text-slate-900 dark:text-white">
                  属性说明
                </h2>
                <div className="rounded-xl border border-slate-200 dark:border-neutral-800 bg-white dark:bg-neutral-900 overflow-x-auto">
                  <table className="w-full text-left border-collapse text-xs">
                    <thead>
                      <tr className="border-b border-slate-200 dark:border-neutral-800 bg-slate-50 dark:bg-neutral-950/60 text-slate-500 dark:text-slate-400">
                        <th className="py-3 px-4 font-semibold whitespace-nowrap">属性</th>
                        <th className="py-3 px-4 font-semibold whitespace-nowrap">类型</th>
                        <th className="py-3 px-4 font-semibold whitespace-nowrap">默认值</th>
                        <th className="py-3 px-4 font-semibold whitespace-nowrap">说明</th>
                      </tr>
                    </thead>
                    <tbody className="divide-y divide-slate-100 dark:divide-neutral-800">
                      {spec.propsDoc.map((prop) => (
                        <tr key={prop.name} className="hover:bg-slate-50/70 dark:hover:bg-neutral-800/30">
                          <td className="py-3 px-4 font-mono font-semibold text-sky-600 dark:text-sky-400 whitespace-nowrap">
                            {prop.name}
                          </td>
                          <td className="py-3 px-4 font-mono text-slate-600 dark:text-slate-300">
                            {prop.type}
                          </td>
                          <td className="py-3 px-4 font-mono text-slate-500 dark:text-slate-400 whitespace-nowrap">
                            {prop.defaultValue}
                          </td>
                          <td className="py-3 px-4 text-slate-700 dark:text-slate-300">
                            {prop.description}
                          </td>
                        </tr>
                      ))}
                    </tbody>
                  </table>
                </div>
              </section>
            </div>
          )}
        </main>
      </div>
    </div>
  );
};
