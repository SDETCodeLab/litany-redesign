// Writes the finished pages to the project root. Run: node build.mjs
import { readdirSync, writeFileSync, existsSync, readFileSync } from 'node:fs';
import { layout } from './src/layout.mjs';

const root = new URL('./', import.meta.url);
const files = readdirSync(new URL('src/pages/', root)).filter((f) => f.endsWith('.mjs'));
const pages = (await Promise.all(files.map(async (f) => (await import(`./src/pages/${f}`)).default))).flat();

for (const page of pages) writeFileSync(new URL(page.file, root), layout(page));

// Fail the build on any link, anchor or asset that does not exist.
const problems = [];
const html = new Map(pages.map((p) => [p.file, readFileSync(new URL(p.file, root), 'utf8')]));
for (const [file, text] of html) {
  const refs = [...text.matchAll(/(?:href|src|poster|data-src|data-src-small)="([^"]+)"/g)].map((m) => m[1]);
  const sets = [...text.matchAll(/srcset="([^"]+)"/g)].flatMap((m) => m[1].split(', ').map((s) => s.split(' ')[0]));
  for (const ref of new Set([...refs, ...sets])) {
    if (/^(https?:|tel:|mailto:)/.test(ref)) continue;
    const [path, anchor] = ref.split('#');
    const target = path.split('?')[0] || file;
    if (!existsSync(new URL(target, root))) problems.push(`${file}: missing ${ref}`);
    else if (anchor && !html.get(target)?.includes(`id="${anchor}"`)) problems.push(`${file}: no anchor ${ref}`);
  }
  const ids = [...text.matchAll(/ id="([^"]+)"/g)].map((m) => m[1]);
  for (const id of new Set(ids)) if (ids.filter((x) => x === id).length > 1) problems.push(`${file}: duplicate id ${id}`);
}
if (problems.length) {
  console.error(problems.join('\n'));
  process.exit(1);
}
console.log(`Built ${pages.length} pages; all links and assets found.`);
