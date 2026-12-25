import React from 'react';
import { CodeBlock } from './CodeBlock';
import { DocEntry, resolveRelativeDocHref, slugifyHeading } from '../data/docsLoader';

interface MarkdownRendererProps {
  doc: DocEntry;
  onNavigatePath: (path: string) => void;
}

type BlockNode =
  | { type: 'heading'; level: 1 | 2 | 3 | 4 | 5 | 6; text: string; id: string }
  | { type: 'paragraph'; text: string }
  | { type: 'code'; lang: string; code: string }
  | { type: 'blockquote'; lines: string[] }
  | { type: 'list'; ordered: boolean; items: string[] }
  | { type: 'table'; headers: string[]; alignments: ('left' | 'center' | 'right')[]; rows: string[][] }
  | { type: 'hr' };

function splitTableRow(line: string): string[] {
  const trimmed = line.trim().replace(/^\|/, '').replace(/\|$/, '');
  const cells: string[] = [];
  let current = '';
  for (let i = 0; i < trimmed.length; i++) {
    const ch = trimmed[i];
    if (ch === '\\' && trimmed[i + 1] === '|') {
      current += '|';
      i++;
    } else if (ch === '|') {
      cells.push(current.trim());
      current = '';
    } else {
      current += ch;
    }
  }
  cells.push(current.trim());
  return cells;
}

function isTableSeparatorLine(line: string): boolean {
  const trimmed = line.trim();
  if (!trimmed.includes('|') && !trimmed.includes('-')) return false;
  const cells = splitTableRow(trimmed);
  return cells.length > 0 && cells.every((c) => /^:?-{2,}:?$/.test(c));
}

function parseAlignments(line: string): ('left' | 'center' | 'right')[] {
  return splitTableRow(line).map((cell) => {
    const left = cell.startsWith(':');
    const right = cell.endsWith(':');
    if (left && right) return 'center';
    if (right) return 'right';
    return 'left';
  });
}

function parseMarkdownBlocks(markdown: string): BlockNode[] {
  const lines = markdown.split(/\r?\n/);
  const blocks: BlockNode[] = [];
  const headingCounts = new Map<string, number>();

  let i = 0;
  while (i < lines.length) {
    const line = lines[i];

    // Blank line
    if (/^\s*$/.test(line)) {
      i++;
      continue;
    }

    // Fenced code block
    const fenceMatch = line.match(/^\s*```([^\s`]*)\s*$/);
    if (fenceMatch) {
      const lang = fenceMatch[1] || 'TSX';
      const codeLines: string[] = [];
      i++;
      while (i < lines.length && !/^\s*```\s*$/.test(lines[i])) {
        codeLines.push(lines[i]);
        i++;
      }
      i++; // consume closing fence
      blocks.push({ type: 'code', lang: lang.toUpperCase(), code: codeLines.join('\n') });
      continue;
    }

    // Horizontal rule
    if (/^\s*(?:---+|___+|\*\*\*+)\s*$/.test(line)) {
      blocks.push({ type: 'hr' });
      i++;
      continue;
    }

    // Heading
    const headingMatch = line.match(/^(#{1,6})\s+(.+)$/);
    if (headingMatch) {
      const level = headingMatch[1].length as 1 | 2 | 3 | 4 | 5 | 6;
      const text = headingMatch[2].trim();
      const plain = text.replace(/`/g, '');
      const baseId = slugifyHeading(plain) || 'section';
      const seen = headingCounts.get(baseId) || 0;
      headingCounts.set(baseId, seen + 1);
      const id = seen === 0 ? baseId : `${baseId}-${seen}`;
      blocks.push({ type: 'heading', level, text, id });
      i++;
      continue;
    }

    // Blockquote
    if (/^\s*>\s?/.test(line)) {
      const quoteLines: string[] = [];
      while (i < lines.length && /^\s*>\s?/.test(lines[i])) {
        quoteLines.push(lines[i].replace(/^\s*>\s?/, ''));
        i++;
      }
      blocks.push({ type: 'blockquote', lines: quoteLines });
      continue;
    }

    // Table
    if (line.includes('|') && i + 1 < lines.length && isTableSeparatorLine(lines[i + 1])) {
      const headers = splitTableRow(line);
      const alignments = parseAlignments(lines[i + 1]);
      i += 2;
      const rows: string[][] = [];
      while (i < lines.length && lines[i].includes('|') && !/^\s*$/.test(lines[i])) {
        rows.push(splitTableRow(lines[i]));
        i++;
      }
      blocks.push({ type: 'table', headers, alignments, rows });
      continue;
    }

    // Unordered or ordered list
    const ulMatch = line.match(/^\s*[-*+]\s+(.+)$/);
    const olMatch = line.match(/^\s*\d+\.\s+(.+)$/);
    if (ulMatch || olMatch) {
      const ordered = Boolean(olMatch);
      const items: string[] = [];
      const itemPattern = ordered ? /^\s*\d+\.\s+(.+)$/ : /^\s*[-*+]\s+(.+)$/;
      while (i < lines.length) {
        const m = lines[i].match(itemPattern);
        if (!m) break;
        items.push(m[1]);
        i++;
      }
      blocks.push({ type: 'list', ordered, items });
      continue;
    }

    // Paragraph (collect contiguous lines until blank or block start)
    const paraLines: string[] = [];
    while (
      i < lines.length &&
      !/^\s*$/.test(lines[i]) &&
      !/^\s*```/.test(lines[i]) &&
      !/^#{1,6}\s+/.test(lines[i]) &&
      !/^\s*>\s?/.test(lines[i]) &&
      !/^\s*[-*+]\s+/.test(lines[i]) &&
      !/^\s*\d+\.\s+/.test(lines[i]) &&
      !/^\s*(?:---+|___+|\*\*\*+)\s*$/.test(lines[i]) &&
      !(lines[i].includes('|') && i + 1 < lines.length && isTableSeparatorLine(lines[i + 1]))
    ) {
      paraLines.push(lines[i].trim());
      i++;
    }
    if (paraLines.length > 0) {
      blocks.push({ type: 'paragraph', text: paraLines.join(' ') });
    } else {
      i++;
    }
  }

  return blocks;
}

export const MarkdownRenderer: React.FC<MarkdownRendererProps> = ({
  doc,
  onNavigatePath,
}) => {
  const blocks = React.useMemo(() => parseMarkdownBlocks(doc.markdown), [doc.markdown]);

  const renderInline = (text: string, keyPrefix: string): React.ReactNode[] => {
    const nodes: React.ReactNode[] = [];
    const tokenRegex = /(`[^`]+`|\*\*[^*]+\*\*|\*[^*]+\*|~~[^~]+~~|\[[^\]]+\]\([^)]+\))/g;
    let lastIndex = 0;
    let match: RegExpExecArray | null;
    let idx = 0;

    while ((match = tokenRegex.exec(text)) !== null) {
      if (match.index > lastIndex) {
        nodes.push(text.slice(lastIndex, match.index));
      }
      const token = match[0];
      const key = `${keyPrefix}-${idx++}`;

      if (token.startsWith('`') && token.endsWith('`')) {
        nodes.push(
          <code
            key={key}
            className="px-1.5 py-0.5 mx-0.5 rounded-md bg-slate-100 dark:bg-neutral-800 text-sky-600 dark:text-sky-400 font-mono text-[0.85em]"
          >
            {token.slice(1, -1)}
          </code>
        );
      } else if (token.startsWith('**') && token.endsWith('**')) {
        nodes.push(
          <strong key={key} className="font-semibold text-slate-900 dark:text-white">
            {renderInline(token.slice(2, -2), key)}
          </strong>
        );
      } else if (token.startsWith('*') && token.endsWith('*')) {
        nodes.push(
          <em key={key} className="italic">
            {renderInline(token.slice(1, -1), key)}
          </em>
        );
      } else if (token.startsWith('~~') && token.endsWith('~~')) {
        nodes.push(
          <del key={key} className="line-through text-slate-400">
            {renderInline(token.slice(2, -2), key)}
          </del>
        );
      } else {
        const linkMatch = token.match(/^\[([^\]]+)\]\(([^)]+)\)$/);
        if (linkMatch) {
          const label = linkMatch[1];
          const rawHref = linkMatch[2].trim();
          const resolved = resolveRelativeDocHref(doc, rawHref);

          if (resolved.type === 'doc') {
            nodes.push(
              <a
                key={key}
                href={resolved.target}
                onClick={(e) => {
                  if (!e.metaKey && !e.ctrlKey && !e.shiftKey && e.button === 0) {
                    e.preventDefault();
                    onNavigatePath(resolved.target);
                  }
                }}
                className="text-sky-600 dark:text-sky-400 font-medium underline decoration-sky-500/30 underline-offset-4 hover:decoration-sky-500 transition-colors"
              >
                {label}
              </a>
            );
          } else if (resolved.type === 'hash') {
            nodes.push(
              <a
                key={key}
                href={resolved.target}
                className="text-sky-600 dark:text-sky-400 font-medium underline decoration-sky-500/30 underline-offset-4 hover:decoration-sky-500 transition-colors"
              >
                {label}
              </a>
            );
          } else {
            nodes.push(
              <a
                key={key}
                href={resolved.target}
                target="_blank"
                rel="noopener noreferrer"
                className="text-sky-600 dark:text-sky-400 font-medium underline decoration-sky-500/30 underline-offset-4 hover:decoration-sky-500 transition-colors"
              >
                {label}
              </a>
            );
          }
        }
      }

      lastIndex = tokenRegex.lastIndex;
    }

    if (lastIndex < text.length) {
      nodes.push(text.slice(lastIndex));
    }
    return nodes;
  };

  return (
    <article className="space-y-6 text-slate-700 dark:text-slate-300 leading-relaxed">
      {blocks.map((block, index) => {
        switch (block.type) {
          case 'heading': {
            if (block.level === 1) {
              return (
                <h1
                  key={index}
                  id={block.id}
                  className="text-2xl sm:text-3xl font-extrabold text-slate-900 dark:text-white tracking-tight scroll-mt-24 [text-wrap:balance]"
                >
                  {renderInline(block.text, `h1-${index}`)}
                </h1>
              );
            }
            if (block.level === 2) {
              return (
                <h2
                  key={index}
                  id={block.id}
                  className="pt-4 text-lg sm:text-xl font-bold text-slate-900 dark:text-white tracking-tight border-b border-slate-200 dark:border-neutral-800 pb-2 scroll-mt-24"
                >
                  {renderInline(block.text, `h2-${index}`)}
                </h2>
              );
            }
            return (
              <h3
                key={index}
                id={block.id}
                className="pt-2 text-base font-bold text-slate-900 dark:text-white tracking-tight scroll-mt-24"
              >
                {renderInline(block.text, `h3-${index}`)}
              </h3>
            );
          }

          case 'paragraph':
            return (
              <p key={index} className="text-sm sm:text-[15px] leading-7 max-w-[75ch]">
                {renderInline(block.text, `p-${index}`)}
              </p>
            );

          case 'code':
            return (
              <div key={index}>
                <CodeBlock code={block.code} title={block.lang} />
              </div>
            );

          case 'blockquote':
            return (
              <blockquote
                key={index}
                className="rounded-xl border border-slate-200 dark:border-neutral-800 bg-slate-50 dark:bg-neutral-900/60 px-4 py-3 text-sm text-slate-600 dark:text-slate-300 space-y-1.5"
              >
                {block.lines.map((line, lIdx) => (
                  <p key={lIdx} className="leading-6">
                    {renderInline(line, `bq-${index}-${lIdx}`)}
                  </p>
                ))}
              </blockquote>
            );

          case 'list': {
            const ListTag = block.ordered ? 'ol' : 'ul';
            return (
              <ListTag
                key={index}
                className={`space-y-2 pl-5 text-sm sm:text-[15px] max-w-[75ch] ${
                  block.ordered ? 'list-decimal' : 'list-disc'
                } marker:text-slate-400`}
              >
                {block.items.map((item, itemIdx) => (
                  <li key={itemIdx} className="leading-7 pl-1">
                    {renderInline(item, `li-${index}-${itemIdx}`)}
                  </li>
                ))}
              </ListTag>
            );
          }

          case 'table':
            return (
              <div
                key={index}
                className="rounded-xl border border-slate-200 dark:border-neutral-800 bg-white dark:bg-neutral-900 overflow-x-auto"
              >
                <table className="w-full text-left border-collapse text-xs">
                  <thead>
                    <tr className="border-b border-slate-200 dark:border-neutral-800 bg-slate-50 dark:bg-neutral-950/60 text-slate-500 dark:text-slate-400">
                      {block.headers.map((header, hIdx) => {
                        const align = block.alignments[hIdx] || 'left';
                        return (
                          <th
                            key={hIdx}
                            className={`py-3 px-4 font-semibold whitespace-nowrap ${
                              align === 'right'
                                ? 'text-right'
                                : align === 'center'
                                  ? 'text-center'
                                  : 'text-left'
                            }`}
                          >
                            {renderInline(header, `th-${index}-${hIdx}`)}
                          </th>
                        );
                      })}
                    </tr>
                  </thead>
                  <tbody className="divide-y divide-slate-100 dark:divide-neutral-800">
                    {block.rows.map((row, rIdx) => (
                      <tr
                        key={rIdx}
                        className="hover:bg-slate-50/70 dark:hover:bg-neutral-800/30 transition-colors"
                      >
                        {block.headers.map((_, cIdx) => {
                          const align = block.alignments[cIdx] || 'left';
                          const cellText = row[cIdx] ?? '';
                          return (
                            <td
                              key={cIdx}
                              className={`py-3 px-4 text-slate-700 dark:text-slate-300 ${
                                align === 'right'
                                  ? 'text-right'
                                  : align === 'center'
                                    ? 'text-center'
                                    : 'text-left'
                              }`}
                            >
                              {renderInline(cellText, `td-${index}-${rIdx}-${cIdx}`)}
                            </td>
                          );
                        })}
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>
            );

          case 'hr':
            return <hr key={index} className="border-0 border-t border-slate-200 dark:border-neutral-800 my-6" />;

          default:
            return null;
        }
      })}
    </article>
  );
};
