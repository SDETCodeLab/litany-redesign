// One page for each project in src/content/project-pages.json. The facts come from the project data sheets.
import { projects, projectPages, esc, photo, button, ghost, link, leader, paragraphs, section, headingRow, factList, relatedTiles, enquire } from '../lib.mjs';

const table = ({ caption, head, rows }) => `
<table class="data-table"><caption>${esc(caption)}</caption>
<thead><tr>${head.map((h) => `<th scope="col">${esc(h)}</th>`).join('')}</tr></thead>
<tbody>${rows.map(([first, ...rest]) => `<tr${first === 'Total' ? ' class="total"' : ''}><th scope="row">${esc(first)}</th>${rest.map((c) => `<td>${esc(c)}</td>`).join('')}</tr>`).join('')}</tbody></table>`;

const page = ({ id, title, hero: [key, alt, pos], facts, intro, scope, specs, table: data, photos }) => {
  const project = projects.find((p) => p.id === id);
  const body = `
<section class="page-top">
  <div class="page-top-media">${photo(key, alt, { pos, eager: true })}<div class="shade"></div></div>
  <div class="wrap page-top-title"><div>${link('All projects', 'projects.html')}</div><h1>${esc(title)}</h1>${leader('title')}<p class="subtitle">${esc(project.title)}</p></div>
</section>
${section(`${factList(facts.map(([k, v]) => [esc(k), esc(v)]))}
<div class="split-7-5"><div class="prose lead">${paragraphs(intro)}</div>
  <div class="stack">${button('Contact us', '#enquire')}${ghost('Data sheet (PDF)', `assets/data-sheets/${project.dataSheet}`)}</div></div>`)}
${section(`<div class="split-even">
  <div class="stack stack-fill"><h2>What we did</h2><dl class="terms terms-stacked">${scope.map(([k, v]) => `<div><dt>${esc(k)}</dt><dd>${esc(v)}</dd></div>`).join('')}</dl></div>
  <div class="stack stack-fill"><h2>Facilities</h2><dl class="specs">${specs.map(([k, v]) => `<div><dt>${esc(k)}</dt><dd>${esc(v)}</dd></div>`).join('')}</dl>${data ? table(data) : ''}</div>
</div>`, { tone: 'cobalt' })}
${section(`<h2>Project photos</h2><div class="photo-row three">${photos.map(([k, a, p]) => `<div class="frame">${photo(k, a, { pos: p, sizes: '(min-width:620px) 33vw, 100vw' })}</div>`).join('')}</div>`)}
${section(`${headingRow('Related projects', link('All projects', 'projects.html'))}<div class="tile-row">${relatedTiles(id)}</div>`, { flush: true })}
${enquire(title)}`;
  return { file: `${id}.html`, section: 'projects.html', title, description: intro.at(-1), body };
};

export default projectPages.map(page);
