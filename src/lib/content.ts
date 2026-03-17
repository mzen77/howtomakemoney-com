import fs from 'node:fs';
import path from 'node:path';

const contentDir = path.join(process.cwd(), 'src/content');

function readJsonFile(filePath: string): any {
  try {
    return JSON.parse(fs.readFileSync(filePath, 'utf-8'));
  } catch {
    return null;
  }
}

function parseYamlFrontmatter(raw: string): { data: Record<string, any>; body: string } {
  const match = raw.match(/^---\n([\s\S]*?)\n---\n?([\s\S]*)$/);
  if (!match) return { data: {}, body: raw };
  const yamlStr = match[1];
  const body = match[2].trim();

  const lines = yamlStr.split('\n');
  let idx = 0;

  function cleanValue(val: string): any {
    if (val === 'true') return true;
    if (val === 'false') return false;
    if (/^\d+$/.test(val)) return parseInt(val, 10);
    if ((val.startsWith("'") && val.endsWith("'")) || (val.startsWith('"') && val.endsWith('"'))) {
      return val.slice(1, -1);
    }
    return val;
  }

  function getIndent(line: string): number {
    const m = line.match(/^(\s*)/);
    return m ? m[1].length : 0;
  }

  function parseFoldedBlock(minIndent: number): string {
    const parts: string[] = [];
    while (idx < lines.length) {
      const line = lines[idx];
      if (line.trim() === '') {
        if (idx + 1 < lines.length && getIndent(lines[idx + 1]) >= minIndent) {
          idx++;
          continue;
        }
        break;
      }
      if (getIndent(line) < minIndent) break;
      parts.push(line.trim());
      idx++;
    }
    return parts.join(' ');
  }

  function parseArray(arrayIndent: number): any[] {
    const result: any[] = [];

    while (idx < lines.length) {
      const line = lines[idx];
      if (line.trim() === '') { idx++; continue; }

      const lineIndent = getIndent(line);
      if (lineIndent < arrayIndent) break;

      const dashMatch = line.match(/^(\s*)- (.*)$/);
      if (!dashMatch || lineIndent !== arrayIndent) break;

      const afterDash = dashMatch[2].trim();
      const kvMatch = afterDash.match(/^(\w[\w-]*?):\s*(.*)$/);

      if (kvMatch) {
        const obj: Record<string, any> = {};
        const key = kvMatch[1];
        let val = kvMatch[2].trim();
        idx++;

        if (val === '>-' || val === '>') {
          val = parseFoldedBlock(arrayIndent + 4);
        }
        obj[key] = val === '' ? '' : cleanValue(val);

        const propIndent = arrayIndent + 2;
        while (idx < lines.length) {
          const propLine = lines[idx];
          if (propLine.trim() === '') { idx++; continue; }
          const pIndent = getIndent(propLine);
          if (pIndent < propIndent) break;

          const propKv = propLine.trim().match(/^(\w[\w-]*?):\s*(.*)$/);
          if (propKv && pIndent >= propIndent) {
            const pKey = propKv[1];
            let pVal = propKv[2].trim();
            idx++;
            if (pVal === '>-' || pVal === '>') {
              pVal = parseFoldedBlock(pIndent + 2);
            }
            obj[pKey] = pVal === '' ? '' : cleanValue(pVal);
          } else {
            idx++;
          }
        }
        result.push(obj);
      } else {
        result.push(cleanValue(afterDash));
        idx++;
      }
    }
    return result;
  }

  const data: Record<string, any> = {};

  while (idx < lines.length) {
    const line = lines[idx];
    if (line.trim() === '') { idx++; continue; }

    const kvMatch = line.match(/^(\w[\w-]*?):\s*(.*)$/);
    if (!kvMatch) { idx++; continue; }

    const key = kvMatch[1];
    let value = kvMatch[2].trim();
    idx++;

    if (value === '>-' || value === '>') {
      data[key] = parseFoldedBlock(2);
    } else if (value === '') {
      let peekIdx = idx;
      while (peekIdx < lines.length && lines[peekIdx].trim() === '') peekIdx++;
      if (peekIdx < lines.length && lines[peekIdx].match(/^\s+- /)) {
        const arrIndent = getIndent(lines[peekIdx]);
        idx = peekIdx;
        data[key] = parseArray(arrIndent);
      } else {
        data[key] = '';
      }
    } else {
      data[key] = cleanValue(value);
    }
  }

  return { data, body };
}

function readMdocSingleton(name: string): any {
  const jsonPath = path.join(contentDir, `${name}.json`);
  if (fs.existsSync(jsonPath)) {
    return readJsonFile(jsonPath);
  }
  const mdocPath = path.join(contentDir, name, 'index.mdoc');
  if (fs.existsSync(mdocPath)) {
    const raw = fs.readFileSync(mdocPath, 'utf-8');
    const { data, body } = parseYamlFrontmatter(raw);
    return { ...data, body };
  }
  return {};
}

function readCollectionEntries(collectionName: string): any[] {
  const dir = path.join(contentDir, collectionName);
  if (!fs.existsSync(dir)) return [];

  const entries: any[] = [];
  const items = fs.readdirSync(dir, { withFileTypes: true });

  for (const item of items) {
    if (item.isDirectory()) {
      const slug = item.name;
      const jsonPath = path.join(dir, slug, 'index.json');
      const mdocPath = path.join(dir, slug, 'index.mdoc');

      if (fs.existsSync(jsonPath)) {
        const data = readJsonFile(jsonPath);
        if (data) entries.push({ slug, ...data });
      } else if (fs.existsSync(mdocPath)) {
        const raw = fs.readFileSync(mdocPath, 'utf-8');
        const { data, body } = parseYamlFrontmatter(raw);
        entries.push({ slug, ...data, bodyMarkdown: body, introBodyMarkdown: body });
      }
    } else if (item.name.endsWith('.json')) {
      const data = readJsonFile(path.join(dir, item.name));
      if (data) entries.push(data);
    }
  }

  return entries;
}

// Singletons
export function getSiteSettings() {
  return readJsonFile(path.join(contentDir, 'site-settings.json')) || {};
}

export function getHomepage() {
  return readJsonFile(path.join(contentDir, 'homepage.json')) || {};
}

export function getContactPage() {
  return readJsonFile(path.join(contentDir, 'contact-page.json')) || {};
}

export function getMethodologyPage() {
  return readMdocSingleton('methodology-page');
}

export function getAboutPage() {
  return readMdocSingleton('about-page');
}

export function getPrivacyPolicy() {
  return readMdocSingleton('privacy-policy');
}

export function getTermsPage() {
  return readMdocSingleton('terms-page');
}

// Collections
export function getAllCategories(): any[] {
  return readCollectionEntries('categories')
    .sort((a, b) => (a.sortOrder || 0) - (b.sortOrder || 0));
}

export function getCategory(slug: string): any | null {
  return getAllCategories().find((c: any) => c.slug === slug) || null;
}

export function getAllMethods(): any[] {
  return readCollectionEntries('methods');
}

export function getAllGuides(): any[] {
  return readCollectionEntries('guides')
    .sort((a, b) => new Date(b.publishDate || 0).getTime() - new Date(a.publishDate || 0).getTime());
}

export function getGuide(slug: string): any | null {
  return getAllGuides().find((g: any) => g.slug === slug) || null;
}

export function markdownToHtml(markdown: string): string {
  if (!markdown) return '';
  let html = markdown;

  html = html.replace(/^#### (.+)$/gm, '<h4 class="font-sans font-medium text-xl text-ink mt-8 mb-3">$1</h4>');
  html = html.replace(/^### (.+)$/gm, '<h3 class="font-sans font-medium text-2xl text-ink mt-10 mb-4">$1</h3>');
  html = html.replace(/^## (.+)$/gm, (_, t) => {
    const id = t.toLowerCase().replace(/[^a-z0-9]+/g, '-').replace(/^-|-$/g, '');
    return `<h2 class="font-sans font-medium text-3xl text-ink mt-12 mb-4" id="${id}">${t}</h2>`;
  });

  html = html.replace(/\*\*\*(.+?)\*\*\*/g, '<strong><em>$1</em></strong>');
  html = html.replace(/\*\*(.+?)\*\*/g, '<strong>$1</strong>');
  html = html.replace(/\*(.+?)\*/g, '<em>$1</em>');
  html = html.replace(/\[(.+?)\]\((.+?)\)/g, '<a href="$2" class="text-coral hover:underline">$1</a>');
  html = html.replace(/^- (.+)$/gm, '<li class="ml-6 list-disc">$1</li>');
  html = html.replace(/((?:<li[^>]*>.*<\/li>\n?)+)/g, '<ul class="space-y-2 my-4">$1</ul>');

  const lines = html.split('\n');
  const result: string[] = [];
  for (const line of lines) {
    const trimmed = line.trim();
    if (trimmed === '') result.push('');
    else if (trimmed.startsWith('<')) result.push(trimmed);
    else result.push(`<p class="font-serif text-lg text-ink/80 leading-relaxed my-4">${trimmed}</p>`);
  }

  return result.join('\n');
}

export function extractToc(markdown: string): { id: string; text: string; level: number }[] {
  if (!markdown) return [];
  const headings: { id: string; text: string; level: number }[] = [];
  for (const line of markdown.split('\n')) {
    const match = line.match(/^(#{2,3}) (.+)$/);
    if (match) {
      const level = match[1].length;
      const text = match[2].trim();
      const id = text.toLowerCase().replace(/[^a-z0-9]+/g, '-').replace(/^-|-$/g, '');
      headings.push({ id, text, level });
    }
  }
  return headings;
}
