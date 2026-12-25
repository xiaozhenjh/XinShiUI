import React, { useEffect, useMemo, useRef, useState } from 'react';
import * as ReactAll from 'react';
import { transform } from 'sucrase';
import * as MotionAll from 'motion/react';
import * as LucideAll from 'lucide-react';
import {
  Check,
  Copy,
  Monitor,
  Play,
  RotateCcw,
  Smartphone,
  Tablet,
  Trash2,
} from 'lucide-react';
import * as NCSUI from '@ncs-ui';
import { NCSButton, NCSErrorBoundary } from '@ncs-ui';

interface PlaygroundPageProps {
  initialCode?: string;
}

const DEFAULT_PLAYGROUND_CODE = `import { useState } from 'react';
import { NCSButton, NCSCard, NCSInput, NCSToggle } from '@xinshisoft/ui';

export default function App() {
  const [text, setText] = useState('');
  const [enabled, setEnabled] = useState(true);

  return (
    <NCSCard title="我的画布" className="w-full max-w-md">
      <div className="space-y-4">
        <NCSInput
          label="标题"
          placeholder="输入内容..."
          value={text}
          onChange={(e) => setText(e.target.value)}
        />
        <NCSToggle
          label="启用状态"
          enabled={enabled}
          onChange={setEnabled}
        />
        <NCSButton onClick={() => setText('')}>
          清空输入
        </NCSButton>
      </div>
    </NCSCard>
  );
}`;

const COMPONENT_SYMBOLS = [
  'NCSButton',
  'NCSIconButton',
  'NCSArrowIcon',
  'NCSRefreshIcon',
  'NCSMenuIcon',
  'NCSThemeIcon',
  'NCSCopyIcon',
  'NCSBellIcon',
  'NCSHeartIcon',
  'NCSSendIcon',
  'NCSInput',
  'NCSToggle',
  'NCSCheckbox',
  'NCSSlider',
  'NCSNumberStepper',
  'NCSSegmented',
  'NCSSelect',
  'NCSCard',
  'NCSHeader',
  'NCSAccordion',
  'NCSBadge',
  'NCSAlert',
  'NCSProgressBar',
  'NCSSpinner',
  'NCSEmptyState',
  'NCSDivider',
  'NCSTooltip',
  'NCSTabs',
  'NCSModal',
  'NCSConfirmDialog',
];

type ViewportSize = 'desktop' | 'tablet' | 'mobile';

function compileUserComponent(source: string): {
  Component: React.ComponentType | null;
  error: string | null;
} {
  try {
    // Strip ES import lines; runtime scope provides React, @ncs-ui, motion/react, lucide-react
    const cleaned = source.replace(
      /^\s*import\s+[\s\S]*?\s+from\s+['"][^'"]+['"];?\s*$/gm,
      ''
    );

    const { code } = transform(cleaned, {
      transforms: ['typescript', 'jsx'],
      jsxRuntime: 'classic',
      jsxPragma: 'React.createElement',
      jsxFragmentPragma: 'React.Fragment',
    });

    const transformed = code
      .replace(/export\s+default\s+function\s+([A-Za-z0-9_]+)/g, 'const __DefaultExport = function $1')
      .replace(/export\s+default\s+/g, 'const __DefaultExport = ')
      .replace(/export\s+(const|let|var|function|class)\s+/g, '$1 ');

    const scopeKeys = [
      'React',
      ...Object.keys(ReactAll).filter((k) => k !== 'default' && /^[A-Za-z_$][A-Za-z0-9_$]*$/.test(k)),
      ...Object.keys(NCSUI).filter((k) => k !== 'default' && /^[A-Za-z_$][A-Za-z0-9_$]*$/.test(k)),
      ...Object.keys(MotionAll).filter((k) => k !== 'default' && /^[A-Za-z_$][A-Za-z0-9_$]*$/.test(k) && !(k in ReactAll) && !(k in NCSUI)),
      ...Object.keys(LucideAll).filter((k) => k !== 'default' && /^[A-Za-z_$][A-Za-z0-9_$]*$/.test(k) && !(k in ReactAll) && !(k in NCSUI) && !(k in MotionAll)),
    ];

    const scopeValues = scopeKeys.map((key) => {
      if (key === 'React') return ReactAll;
      if (key in ReactAll) return (ReactAll as Record<string, any>)[key];
      if (key in NCSUI) return (NCSUI as Record<string, any>)[key];
      if (key in MotionAll) return (MotionAll as Record<string, any>)[key];
      if (key in LucideAll) return (LucideAll as Record<string, any>)[key];
      return undefined;
    });

    const wrappedBody = `
      "use strict";
      ${transformed}
      if (typeof __DefaultExport !== 'undefined') return __DefaultExport;
      if (typeof App !== 'undefined') return App;
      return null;
    `;

    const factory = new Function(...scopeKeys, wrappedBody);
    const result = factory(...scopeValues);

    if (!result) {
      return {
        Component: null,
        error: '请定义一个组件（例如 export default function App() { return ... }）。',
      };
    }

    if (typeof result === 'function') {
      return { Component: result, error: null };
    }

    if (React.isValidElement(result)) {
      const StaticElement: React.FC = () => result;
      return { Component: StaticElement, error: null };
    }

    return { Component: null, error: '默认导出必须是一个 React 组件或 JSX 元素。' };
  } catch (err: any) {
    return {
      Component: null,
      error: err?.message || String(err),
    };
  }
}

export const PlaygroundPage: React.FC<PlaygroundPageProps> = ({ initialCode }) => {
  const [code, setCode] = useState<string>(initialCode || DEFAULT_PLAYGROUND_CODE);
  const [executedCode, setExecutedCode] = useState<string>(initialCode || DEFAULT_PLAYGROUND_CODE);
  const [autoRun, setAutoRun] = useState<boolean>(true);
  const [runVersion, setRunVersion] = useState<number>(0);
  const [viewport, setViewport] = useState<ViewportSize>('desktop');
  const [copied, setCopied] = useState<boolean>(false);

  const textareaRef = useRef<HTMLTextAreaElement>(null);
  const gutterRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    if (initialCode) {
      setCode(initialCode);
      setExecutedCode(initialCode);
      setRunVersion((v) => v + 1);
    }
  }, [initialCode]);

  useEffect(() => {
    if (!autoRun) return;
    const timer = window.setTimeout(() => {
      setExecutedCode(code);
      setRunVersion((v) => v + 1);
    }, 260);
    return () => window.clearTimeout(timer);
  }, [code, autoRun]);

  const { Component: CompiledComponent, error: compileError } = useMemo(
    () => compileUserComponent(executedCode),
    [executedCode]
  );

  const lineCount = useMemo(() => code.split('\n').length, [code]);

  const handleRunNow = () => {
    setExecutedCode(code);
    setRunVersion((v) => v + 1);
  };

  const handleCopy = async () => {
    try {
      await navigator.clipboard.writeText(code);
      setCopied(true);
      window.setTimeout(() => setCopied(false), 1600);
    } catch {
      setCopied(false);
    }
  };

  const handleReset = () => {
    setCode(DEFAULT_PLAYGROUND_CODE);
    setExecutedCode(DEFAULT_PLAYGROUND_CODE);
    setRunVersion((v) => v + 1);
  };

  const handleClear = () => {
    const emptyTemplate = `export default function App() {\n  return (\n    <div className="p-4">\n      \n    </div>\n  );\n}`;
    setCode(emptyTemplate);
    if (autoRun) {
      setExecutedCode(emptyTemplate);
      setRunVersion((v) => v + 1);
    }
  };

  const syncScroll = () => {
    if (textareaRef.current && gutterRef.current) {
      gutterRef.current.scrollTop = textareaRef.current.scrollTop;
    }
  };

  const insertAtCursor = (snippet: string) => {
    const el = textareaRef.current;
    if (!el) {
      setCode((prev) => `${prev}\n${snippet}`);
      return;
    }
    const start = el.selectionStart;
    const end = el.selectionEnd;
    const next = code.slice(0, start) + snippet + code.slice(end);
    setCode(next);
    window.requestAnimationFrame(() => {
      el.focus();
      el.setSelectionRange(start + snippet.length, start + snippet.length);
    });
  };

  const handleKeyDown = (e: React.KeyboardEvent<HTMLTextAreaElement>) => {
    const el = e.currentTarget;
    const start = el.selectionStart;
    const end = el.selectionEnd;

    if ((e.metaKey || e.ctrlKey) && e.key === 'Enter') {
      e.preventDefault();
      handleRunNow();
      return;
    }

    if (e.key === 'Tab') {
      e.preventDefault();
      if (e.shiftKey) {
        const lineStart = code.lastIndexOf('\n', start - 1) + 1;
        if (code.slice(lineStart, lineStart + 2) === '  ') {
          const next = code.slice(0, lineStart) + code.slice(lineStart + 2);
          setCode(next);
          window.requestAnimationFrame(() => {
            el.setSelectionRange(Math.max(lineStart, start - 2), Math.max(lineStart, end - 2));
          });
        }
      } else {
        const next = code.slice(0, start) + '  ' + code.slice(end);
        setCode(next);
        window.requestAnimationFrame(() => {
          el.setSelectionRange(start + 2, start + 2);
        });
      }
      return;
    }

    if (e.key === 'Enter') {
      const lineStart = code.lastIndexOf('\n', start - 1) + 1;
      const currentLine = code.slice(lineStart, start);
      const indentMatch = currentLine.match(/^\s*/);
      const indent = indentMatch ? indentMatch[0] : '';
      const extraIndent = /[{([>]$/.test(currentLine.trim()) ? '  ' : '';
      e.preventDefault();
      const insertion = `\n${indent}${extraIndent}`;
      const next = code.slice(0, start) + insertion + code.slice(end);
      setCode(next);
      window.requestAnimationFrame(() => {
        const pos = start + insertion.length;
        el.setSelectionRange(pos, pos);
      });
      return;
    }

    const pairs: Record<string, string> = {
      '(': ')',
      '[': ']',
      '{': '}',
      '"': '"',
      "'": "'",
    };

    if (pairs[e.key] && start === end) {
      e.preventDefault();
      const close = pairs[e.key];
      const next = code.slice(0, start) + e.key + close + code.slice(end);
      setCode(next);
      window.requestAnimationFrame(() => {
        el.setSelectionRange(start + 1, start + 1);
      });
    }
  };

  const viewportClass =
    viewport === 'mobile'
      ? 'max-w-[390px]'
      : viewport === 'tablet'
        ? 'max-w-[768px]'
        : 'max-w-full';

  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 py-6 sm:py-8 space-y-4">
      {/* Toolbar */}
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3 pb-4 border-b border-slate-200 dark:border-neutral-800">
        <div className="flex flex-wrap items-center gap-2">
          <NCSButton
            size="sm"
            icon={<Play className="w-3.5 h-3.5" />}
            onClick={handleRunNow}
            className="whitespace-nowrap shrink-0"
          >
            运行
          </NCSButton>
          <NCSButton
            size="sm"
            variant="outline"
            icon={copied ? <Check className="w-3.5 h-3.5 text-emerald-500" /> : <Copy className="w-3.5 h-3.5" />}
            onClick={handleCopy}
            className="whitespace-nowrap shrink-0"
          >
            {copied ? '已复制' : '复制'}
          </NCSButton>
          <NCSButton
            size="sm"
            variant="ghost"
            icon={<Trash2 className="w-3.5 h-3.5" />}
            onClick={handleClear}
            className="whitespace-nowrap shrink-0"
          >
            清空
          </NCSButton>
          <NCSButton
            size="sm"
            variant="ghost"
            icon={<RotateCcw className="w-3.5 h-3.5" />}
            onClick={handleReset}
            className="whitespace-nowrap shrink-0"
          >
            重置
          </NCSButton>
        </div>

        <div className="flex items-center gap-3 self-start sm:self-center">
          <label className="inline-flex items-center gap-2 text-xs font-medium text-slate-600 dark:text-slate-300 cursor-pointer select-none whitespace-nowrap">
            <input
              type="checkbox"
              checked={autoRun}
              onChange={(e) => setAutoRun(e.target.checked)}
              className="rounded border-slate-300 text-sky-500 focus:ring-sky-500"
            />
            <span>自动运行</span>
          </label>

          <div className="inline-flex items-center rounded-lg border border-slate-200 dark:border-neutral-800 bg-white dark:bg-neutral-900 p-0.5">
            <button
              type="button"
              onClick={() => setViewport('desktop')}
              title="桌面宽度"
              className={`p-1.5 rounded-md transition-colors cursor-pointer ${
                viewport === 'desktop'
                  ? 'bg-sky-500 text-white'
                  : 'text-slate-500 hover:text-slate-900 dark:text-slate-400 dark:hover:text-white'
              }`}
            >
              <Monitor className="w-4 h-4" />
            </button>
            <button
              type="button"
              onClick={() => setViewport('tablet')}
              title="平板宽度"
              className={`p-1.5 rounded-md transition-colors cursor-pointer ${
                viewport === 'tablet'
                  ? 'bg-sky-500 text-white'
                  : 'text-slate-500 hover:text-slate-900 dark:text-slate-400 dark:hover:text-white'
              }`}
            >
              <Tablet className="w-4 h-4" />
            </button>
            <button
              type="button"
              onClick={() => setViewport('mobile')}
              title="手机宽度"
              className={`p-1.5 rounded-md transition-colors cursor-pointer ${
                viewport === 'mobile'
                  ? 'bg-sky-500 text-white'
                  : 'text-slate-500 hover:text-slate-900 dark:text-slate-400 dark:hover:text-white'
              }`}
            >
              <Smartphone className="w-4 h-4" />
            </button>
          </div>
        </div>
      </div>

      {/* Quick Symbol Bar */}
      <div className="flex items-center gap-1.5 overflow-x-auto no-scrollbar pb-1">
        {COMPONENT_SYMBOLS.map((sym) => (
          <button
            key={sym}
            type="button"
            onClick={() => insertAtCursor(`<${sym} />`)}
            className="px-2.5 py-1 rounded-md border border-slate-200 dark:border-neutral-800 bg-white dark:bg-neutral-900 font-mono text-xs text-slate-600 dark:text-slate-300 hover:border-sky-500 hover:text-sky-600 dark:hover:text-sky-400 transition-colors whitespace-nowrap shrink-0 cursor-pointer"
          >
            {sym}
          </button>
        ))}
      </div>

      {/* Split Editor + Live Output */}
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-5 items-stretch">
        {/* Code Editor */}
        <div className="lg:col-span-6 rounded-2xl border border-slate-200 dark:border-neutral-800 bg-slate-950 text-slate-100 overflow-hidden flex flex-col h-[460px] lg:h-[620px]">
          <div className="px-4 py-2.5 border-b border-neutral-800 bg-neutral-900 flex items-center justify-between text-xs font-mono text-slate-400">
            <span>App.tsx</span>
            <span>Ctrl / Cmd + Enter 运行</span>
          </div>

          <div className="relative flex-1 flex min-h-0">
            {/* Line Numbers */}
            <div
              ref={gutterRef}
              aria-hidden="true"
              className="w-11 shrink-0 py-4 pr-2.5 text-right font-mono text-xs leading-6 text-slate-500 bg-neutral-950 border-r border-neutral-800/80 select-none overflow-hidden"
            >
              {Array.from({ length: lineCount }, (_, i) => (
                <div key={i}>{i + 1}</div>
              ))}
            </div>

            {/* Editor Textarea */}
            <textarea
              ref={textareaRef}
              value={code}
              onChange={(e) => setCode(e.target.value)}
              onScroll={syncScroll}
              onKeyDown={handleKeyDown}
              spellCheck={false}
              autoCapitalize="off"
              autoComplete="off"
              autoCorrect="off"
              aria-label="TSX 代码编辑器"
              className="flex-1 w-full h-full p-4 bg-transparent text-slate-100 font-mono text-xs leading-6 resize-none focus:outline-none custom-scrollbar whitespace-pre overflow-auto"
            />
          </div>
        </div>

        {/* Live Preview Canvas */}
        <div className="lg:col-span-6 rounded-2xl border border-slate-200 dark:border-neutral-800 bg-slate-100/70 dark:bg-neutral-950 p-4 sm:p-6 flex flex-col min-h-[460px] lg:h-[620px] overflow-auto">
          <div
            className={`w-full ${viewportClass} mx-auto flex-1 rounded-2xl border border-slate-200 dark:border-neutral-800 bg-white dark:bg-neutral-900 p-6 flex items-center justify-center overflow-auto transition-all duration-200`}
          >
            {compileError ? (
              <div className="w-full rounded-xl border border-rose-500/30 bg-rose-50 dark:bg-rose-950/20 p-4 text-xs font-mono text-rose-700 dark:text-rose-300 whitespace-pre-wrap break-words">
                {compileError}
              </div>
            ) : CompiledComponent ? (
              <NCSErrorBoundary key={runVersion} id="PlaygroundPreview">
                <div className="w-full flex items-center justify-center">
                  <CompiledComponent />
                </div>
              </NCSErrorBoundary>
            ) : null}
          </div>
        </div>
      </div>
    </div>
  );
};
