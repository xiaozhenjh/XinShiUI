import React, { useMemo, useState } from 'react';
import { ExternalLink, FileText, Play } from 'lucide-react';
import { NCSButton, NCSCopyIcon, NCSSelect } from '@ncs-ui';
import {
  CATEGORY_LABELS,
  COMPONENT_REGISTRY,
  ComponentCategory,
  getComponentSpec,
} from '../data/componentsRegistry';
import {
  GUIDE_DOCS,
  extractHeadings,
  getDocByPathname,
} from '../data/docsLoader';
import { MarkdownRenderer } from '../components/MarkdownRenderer';
import { ComponentStage } from '../components/ComponentStage';

interface DocsPageProps {
  docPath: string;
  onNavigateDoc: (path: string) => void;
  onOpenInPlayground: (componentId: string) => void;
}

const CATEGORIES: ComponentCategory[] = ['buttons', 'forms', 'layout', 'feedback', 'overlay'];

export const DocsPage: React.FC<DocsPageProps> = ({
  docPath,
  onNavigateDoc,
  onOpenInPlayground,
}) => {
  const [copiedRaw, setCopiedRaw] = useState(false);

  const doc = useMemo(() => getDocByPathname(docPath), [docPath]);
  const headings = useMemo(() => (doc ? extractHeadings(doc.markdown) : []), [doc]);

  const mobileDocOptions = useMemo(() => {
    const guideItems = GUIDE_DOCS.map((g) => ({
      value: g.canonicalPath,
      label: g.title,
      description: g.rawUrl,
    }));
    const componentItems = COMPONENT_REGISTRY.map((c) => ({
      value: `/doc/components/${c.id}`,
      label: c.name,
      description: CATEGORY_LABELS[c.category],
    }));
    return [...guideItems, ...componentItems];
  }, []);

  const handleCopyMarkdown = async () => {
    if (!doc) return;
    try {
      await navigator.clipboard.writeText(doc.markdown);
      setCopiedRaw(true);
      window.setTimeout(() => setCopiedRaw(false), 1600);
    } catch {
      setCopiedRaw(false);
    }
  };

  const componentSpec = doc?.componentId ? getComponentSpec(doc.componentId) : null;

  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 py-8">
      <div className="flex flex-col lg:flex-row gap-8">
        {/* Mobile Document Selector */}
        <div className="lg:hidden space-y-3">
          <NCSSelect
            value={doc?.canonicalPath || '/doc'}
            onChange={(val) => {
              if (val) onNavigateDoc(val);
            }}
            searchable
            placeholder="选择文档页面"
            options={mobileDocOptions}
          />
        </div>

        {/* Desktop Left Sidebar */}
        <aside className="hidden lg:block w-60 shrink-0">
          <nav
            aria-label="文档目录"
            className="sticky top-20 space-y-6 max-h-[calc(100vh-6rem)] overflow-y-auto custom-scrollbar pr-2"
          >
            <div className="space-y-1">
              <div className="px-2.5 text-xs font-semibold text-slate-400 dark:text-slate-500">
                指南
              </div>
              <div className="space-y-0.5">
                {GUIDE_DOCS.map((guide) => {
                  const active = doc?.canonicalPath === guide.canonicalPath;
                  return (
                    <a
                      key={guide.slug}
                      href={guide.canonicalPath}
                      onClick={(e) => {
                        if (!e.metaKey && !e.ctrlKey && !e.shiftKey && e.button === 0) {
                          e.preventDefault();
                          onNavigateDoc(guide.canonicalPath);
                        }
                      }}
                      className={`block px-2.5 py-1.5 rounded-lg text-xs transition-colors truncate ${
                        active
                          ? 'bg-sky-50 dark:bg-sky-950/40 text-sky-600 dark:text-sky-400 font-semibold'
                          : 'text-slate-600 dark:text-slate-400 hover:bg-slate-100 dark:hover:bg-neutral-900 hover:text-slate-900 dark:hover:text-white'
                      }`}
                    >
                      {guide.title}
                    </a>
                  );
                })}
              </div>
            </div>

            {CATEGORIES.map((cat) => {
              const items = COMPONENT_REGISTRY.filter((c) => c.category === cat);
              return (
                <div key={cat} className="space-y-1">
                  <div className="px-2.5 text-xs font-semibold text-slate-400 dark:text-slate-500">
                    {CATEGORY_LABELS[cat]}
                  </div>
                  <div className="space-y-0.5">
                    {items.map((item) => {
                      const targetPath = `/doc/components/${item.id}`;
                      const active = doc?.canonicalPath === targetPath;
                      return (
                        <a
                          key={item.id}
                          href={targetPath}
                          onClick={(e) => {
                            if (!e.metaKey && !e.ctrlKey && !e.shiftKey && e.button === 0) {
                              e.preventDefault();
                              onNavigateDoc(targetPath);
                            }
                          }}
                          className={`block px-2.5 py-1.5 rounded-lg font-mono text-xs transition-colors truncate ${
                            active
                              ? 'bg-sky-50 dark:bg-sky-950/40 text-sky-600 dark:text-sky-400 font-semibold'
                              : 'text-slate-600 dark:text-slate-400 hover:bg-slate-100 dark:hover:bg-neutral-900 hover:text-slate-900 dark:hover:text-white'
                          }`}
                        >
                          {item.name}
                        </a>
                      );
                    })}
                  </div>
                </div>
              );
            })}
          </nav>
        </aside>

        {/* Main Document Content */}
        <main className="flex-1 min-w-0">
          {!doc ? (
            <div className="rounded-2xl border border-slate-200 dark:border-neutral-800 bg-white dark:bg-neutral-900 p-8 sm:p-12 text-center space-y-4">
              <h1 className="text-xl font-bold text-slate-900 dark:text-white">
                未找到对应文档
              </h1>
              <p className="text-sm text-slate-600 dark:text-slate-400">
                当前路径 <span className="font-mono">{docPath}</span> 不存在对应的 Markdown 文档。
              </p>
              <div className="pt-2">
                <NCSButton size="sm" onClick={() => onNavigateDoc('/doc')}>
                  返回文档首页
                </NCSButton>
              </div>
            </div>
          ) : (
            <div className="space-y-8">
              {/* Breadcrumb + Raw Markdown Actions */}
              <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3 pb-4 border-b border-slate-200 dark:border-neutral-800">
                <div className="flex items-center gap-2 text-xs text-slate-500 dark:text-slate-400 font-mono min-w-0 truncate">
                  <a
                    href="/doc"
                    onClick={(e) => {
                      if (!e.metaKey && !e.ctrlKey && !e.shiftKey && e.button === 0) {
                        e.preventDefault();
                        onNavigateDoc('/doc');
                      }
                    }}
                    className="hover:text-slate-900 dark:hover:text-white transition-colors shrink-0"
                  >
                    doc
                  </a>
                  {doc.slug !== 'index' &&
                    doc.slug.split('/').map((seg, i, arr) => (
                      <React.Fragment key={`${seg}-${i}`}>
                        <span aria-hidden="true">/</span>
                        <span
                          className={
                            i === arr.length - 1
                              ? 'text-slate-900 dark:text-white font-semibold truncate'
                              : 'truncate'
                          }
                        >
                          {seg}
                        </span>
                      </React.Fragment>
                    ))}
                </div>

                <div className="flex flex-wrap items-center gap-2 shrink-0">
                  <button
                    type="button"
                    onClick={handleCopyMarkdown}
                    className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-lg border border-slate-200 dark:border-neutral-800 bg-white dark:bg-neutral-900 text-xs font-medium text-slate-700 dark:text-slate-200 hover:bg-slate-50 dark:hover:bg-neutral-800 transition-colors whitespace-nowrap shrink-0 cursor-pointer"
                  >
                    <NCSCopyIcon
                      copied={copiedRaw}
                      size={14}
                      className={copiedRaw ? 'text-emerald-500' : undefined}
                    />
                    <span>{copiedRaw ? '已复制' : '复制源码'}</span>
                  </button>

                  <a
                    href={doc.rawUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-lg border border-slate-200 dark:border-neutral-800 bg-white dark:bg-neutral-900 text-xs font-medium text-slate-700 dark:text-slate-200 hover:bg-slate-50 dark:hover:bg-neutral-800 transition-colors whitespace-nowrap shrink-0"
                  >
                    <FileText className="w-3.5 h-3.5" />
                    <span>查看 .md</span>
                    <ExternalLink className="w-3 h-3 opacity-60" />
                  </a>

                  {componentSpec && (
                    <NCSButton
                      size="sm"
                      icon={<Play className="w-3.5 h-3.5" />}
                      onClick={() => onOpenInPlayground(componentSpec.id)}
                      className="whitespace-nowrap shrink-0"
                    >
                      演练场
                    </NCSButton>
                  )}
                </div>
              </div>

              {/* Live Component Interactive Preview (when viewing a component doc) */}
              {componentSpec && (
                <section className="space-y-3">
                  <div className="p-8 sm:p-10 rounded-2xl border border-slate-200 dark:border-neutral-800 bg-white dark:bg-neutral-900 flex items-center justify-center min-h-[200px]">
                    <ComponentStage
                      componentId={componentSpec.id}
                      propsState={componentSpec.defaultProps}
                    />
                  </div>
                </section>
              )}

              {/* Human-Readable Rendered Markdown */}
              <MarkdownRenderer doc={doc} onNavigatePath={onNavigateDoc} />
            </div>
          )}
        </main>

        {/* Desktop Right Table of Contents */}
        {doc && headings.length > 0 && (
          <aside className="hidden xl:block w-52 shrink-0">
            <div className="sticky top-20 space-y-3 max-h-[calc(100vh-6rem)] overflow-y-auto custom-scrollbar">
              <div className="text-xs font-semibold text-slate-400 dark:text-slate-500">
                本页目录
              </div>
              <ul className="space-y-1.5 text-xs">
                {headings.map((h) => (
                  <li key={h.id} className={h.level === 3 ? 'pl-3' : ''}>
                    <a
                      href={`#${h.id}`}
                      onClick={(e) => {
                        e.preventDefault();
                        const target = document.getElementById(h.id);
                        if (target) {
                          target.scrollIntoView({ behavior: 'smooth', block: 'start' });
                        }
                      }}
                      className="block py-0.5 text-slate-600 dark:text-slate-400 hover:text-sky-600 dark:hover:text-sky-400 transition-colors truncate"
                    >
                      {h.text}
                    </a>
                  </li>
                ))}
              </ul>
            </div>
          </aside>
        )}
      </div>
    </div>
  );
};
