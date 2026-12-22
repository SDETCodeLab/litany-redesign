import { site, services, journey, projects, esc, photo, link, leader, paragraphs, ruled, section, pageTop, contactBand } from '../lib.mjs';

const media = {
  engineering: ['model', '3D model of an offshore platform deck', '50% 50%', 'pengerang-suspended-decks'],
  fabrication: ['shop', 'Welded tubular frames in a fabrication workshop', '50% 60%', 'kaombo-fabrication'],
  construction: ['shell', 'Litany workers fitting a manhole in a tank shell', '60% 60%', 'rapid-steam-cracker-piping'],
  'project-services': ['meeting', 'A project review meeting', '50% 50%', 'gorgon-phase-ii'],
  'joint-integrity': ['joint', 'Technicians working on a bolted valve joint', '50% 50%', ''],
};

const ranges = [
  { label: 'Site Cold Cutting and Bevelling: Cutting, Bevelling, J Prep, Compound Bevel, Internal & External boring pipes', range: '2″ OD to 36″ OD', from: 2, to: 36, max: 40, step: 10, unit: 'in' },
  { label: 'Site Flange Facing Services: NPS Flange, Channel Head, RTJ Flange, Pedestal Crane Face', range: '1/2″ OD - 80″ OD', from: 0.5, to: 80, max: 80, step: 20, unit: 'in' },
  { label: 'Manual and Hydraulic Torqueing: Flange Joint, Heat Exchanger Joint, Vessel Nozzle Joint', range: 'Nut Size 45mm to 145mm', from: 45, to: 145, max: 160, step: 40, unit: 'mm' },
  { label: 'Hydraulic Bolt Tensioning', range: 'Bolt Size 1 7/8″ - 4″ (HBT)', from: 1.875, to: 4, max: 5, step: 1, unit: 'in' },
];

const rangeBar = (r) => {
  const ticks = Array.from({ length: r.max / r.step + 1 }, (_, i) => i * r.step);
  return `<div class="range"><div class="range-label"><span>${esc(r.label)}</span><span>${esc(r.range)}</span></div>
    <div class="range-bar" aria-hidden="true"><span style="left:${(r.from / r.max) * 100}%;width:${((r.to - r.from) / r.max) * 100}%"></span></div>
    <div class="range-ticks" aria-hidden="true">${ticks.map((t) => `<span>${t}${t === r.max ? ` ${r.unit}` : ''}</span>`).join('')}</div></div>`;
};

const block = (s, i) => {
  const [key, alt, pos, related] = media[s.id];
  const joint = s.id === 'joint-integrity';
  const project = projects.find((p) => p.id === related);
  const head = joint ? `<h3>${esc(s.headings[0])}</h3>${ruled(s.lists[0], 'one')}` : `<p class="lead">${esc(s.paragraphs[0])}</p>`;
  const detail = joint
    ? `<div class="stack"><h3>${esc(s.headings[1])}</h3>${ruled(s.lists[1])}</div><div class="ranges">${ranges.map(rangeBar).join('')}</div>`
    : `<div class="split-4-8"><div class="prose">${paragraphs(s.paragraphs.slice(1))}</div><div class="stack stack-fill"><h3>${esc(s.headings[0])}</h3>${ruled(s.lists[0])}<p>Related project: ${link(project.title, project.page || `projects.html#${project.id}`)}</p></div></div>`;
  return `<section class="service" id="${s.id}">
  <div class="media-text top${i % 2 ? ' flip' : ''}"><div class="frame">${photo(key, alt, { pos, sizes: '(min-width:960px) 45vw, 100vw' })}</div><div class="stack"><h2>${esc(s.title)}</h2>${leader()}${head}</div></div>
  ${detail}</section>`;
};

const body = `
${pageTop('Our services', photo('plate', 'A worker in white overalls checking a curved steel tank plate', { pos: '50% 62%', eager: true }), site.tagline)}
<div class="tabs-bar"><div class="wrap"><nav class="tabs" aria-label="Services on this page">${services.map((s) => `<a href="#${s.id}">${esc(s.title)}</a>`).join('')}<a href="#solutions">Our solutions</a></nav></div></div>
${section(`<div class="stack-services">${services.map(block).join('')}</div>`)}
${section(`<div class="split-4-8"><div class="stack"><h2>Our solutions</h2><p class="lead">Innovative approaches to energy challenges</p></div>
<dl class="terms">${journey.solutions.map((s) => `<div><dt>${esc(s.title)}</dt><dd>${esc(s.text)}</dd></div>`).join('')}</dl></div>`, { tone: 'cobalt', id: 'solutions' })}
${contactBand()}`;

export default { file: 'services.html', title: 'Our services', description: 'Engineering, fabrication, construction, project services and mechanical joint integrity from Litany Energy Services.', body };
