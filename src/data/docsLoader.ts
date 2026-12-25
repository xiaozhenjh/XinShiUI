import { COMPONENT_REGISTRY } from './componentsRegistry';

const RAW_DOCS = import.meta.glob('/doc/**/*.md', {
  query: '?raw',
  import: 'default',
  eager: true,
}) as Record<string, string>;

export interface DocEntry {
  slug: string; // e.g. 'index', 'getting-started', 'components/NCSButton'
  filePath: string; // e.g. 'doc/index.md', 'doc/components/NCSButton.md'
  canonicalPath: string; // e.g. '/doc', '/doc/getting-started', '/doc/components/NCSButton'
  rawUrl: string; // e.g. '/doc/index.md', '/doc/getting-started.md', '/doc/components/NCSButton.md'
  title: string;
  markdown: string;
  componentId?: string;
}

export interface DocHeading {
  level: number;
  text: string;
  id: string;
}

function extractTitle(markdown: string, fallback: string): string {
  const match = markdown.match(/^#\s+(.+)$/m);
  return match ? match[1].trim() : fallback;
}

export function slugifyHeading(text: string): string {
  return text
    .toLowerCase()
    .trim()
    .replace(/[`*_~[\]()]/g, '')
    .replace(/[^\w\u4e00-\u9fa5\s-]/g, '')
    .replace(/\s+/g, '-');
}

export function extractHeadings(markdown: string): DocHeading[] {
  const lines = markdown.split(/\r?\n/);
  const headings: DocHeading[] = [];
  let inFence = false;
  const counts = new Map<string, number>();

  for (const line of lines) {
    if (/^\s*```/.test(line)) {
      inFence = !inFence;
      continue;
    }
    if (inFence) continue;

    const match = line.match(/^(#{2,3})\s+(.+)$/);
    if (match) {
      const level = match[1].length;
      const text = match[2].replace(/`/g, '').trim();
      const baseId = slugifyHeading(text) || 'section';
      const seen = counts.get(baseId) || 0;
      counts.set(baseId, seen + 1);
      const id = seen === 0 ? baseId : `${baseId}-${seen}`;
      headings.push({ level, text, id });
    }
  }

  return headings;
}

function buildCanonicalPath(slug: string): string {
  if (slug === 'index') return '/doc';
  if (slug === 'components/index') return '/doc/components';
  return `/doc/${slug}`;
}

const DOC_MAP = new Map<string, DocEntry>();
const COMPONENT_IDS = new Set(COMPONENT_REGISTRY.map((c) => c.id));

for (const [globKey, markdown] of Object.entries(RAW_DOCS)) {
  // globKey looks like '/doc/index.md' or '/doc/components/NCSButton.md'
  const cleanRel = globKey.replace(/^\/doc\//, '').replace(/\.md$/, '');
  const componentMatch = cleanRel.match(/^components\/([^/]+)$/);
  const maybeComponentId = componentMatch?.[1];
  const componentId =
    maybeComponentId && COMPONENT_IDS.has(maybeComponentId) ? maybeComponentId : undefined;

  const entry: DocEntry = {
    slug: cleanRel,
    filePath: `doc/${cleanRel}.md`,
    canonicalPath: buildCanonicalPath(cleanRel),
    rawUrl: `/doc/${cleanRel}.md`,
    title: extractTitle(markdown, cleanRel),
    markdown,
    componentId,
  };
  DOC_MAP.set(cleanRel, entry);
}

export function normalizeDocRouteToSlug(pathname: string): string {
  const clean = pathname.split('?')[0].split('#')[0].replace(/\/+$/, '');
  if (clean === '' || clean === '/doc' || clean === '/doc/index') {
    return 'index';
  }
  if (!clean.startsWith('/doc/')) {
    return 'index';
  }
  const rest = clean.slice('/doc/'.length).replace(/\.md$/, '');
  if (rest === '' || rest === 'index') return 'index';
  if (rest === 'components' || rest === 'components/index') return 'components/index';
  return rest;
}

export function getDocByPathname(pathname: string): DocEntry | null {
  const slug = normalizeDocRouteToSlug(pathname);
  return DOC_MAP.get(slug) || null;
}

export function resolveRelativeDocHref(currentDoc: DocEntry, href: string): {
  type: 'doc' | 'external' | 'hash';
  target: string;
} {
  if (href.startsWith('#')) {
    return { type: 'hash', target: href };
  }
  if (/^https?:\/\//i.test(href) || /^mailto:/i.test(href)) {
    return { type: 'external', target: href };
  }

  const baseDir = currentDoc.filePath.includes('/')
    ? currentDoc.filePath.slice(0, currentDoc.filePath.lastIndexOf('/') + 1)
    : 'doc/';

  const resolved = new URL(href, `https://doc.local/${baseDir}`);
  const pathname = resolved.pathname;

  if (pathname.startsWith('/doc')) {
    const slug = normalizeDocRouteToSlug(pathname);
    const targetDoc = DOC_MAP.get(slug);
    if (targetDoc) {
      return {
        type: 'doc',
        target: `${targetDoc.canonicalPath}${resolved.hash || ''}`,
      };
    }
  }

  return { type: 'external', target: href };
}

export const GUIDE_DOCS: DocEntry[] = ['index', 'getting-started', 'motion', 'components/index']
  .map((slug) => DOC_MAP.get(slug))
  .filter((d): d is DocEntry => Boolean(d));

export function getAllDocEntries(): DocEntry[] {
  return Array.from(DOC_MAP.values());
}
