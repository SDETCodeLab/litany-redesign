import { site, projects, cryodeck, esc, photo, button, link, section, headingRow, tag, tile, form, cryodeckDrawing } from '../lib.mjs';

const project = projects.find((p) => p.id === 'pengerang-suspended-decks');
const { lists, paragraphs } = cryodeck;
const facts = [['Client', esc(project.client)], ['Location', 'Pengerang Deep Water Terminal'], ['Scope', 'Engineering, Procurement &amp; Construction'], ['Product', link('Cryodeck', 'cryodeck.html')]];
const photos = [['hangers', 'Hangers above a suspended deck'], ['bolts', 'Lock bolts along an aluminium deck joint'], ['deckfloor', 'The finished deck surface under a tank roof']];
const related = [
  { photo: 'slop', pos: '30% 50%', title: 'Slop Oil Storage Facilities for Petronas RAPID Project', text: 'TOYO/TTCL', href: 'projects.html#rapid-slop-oil' },
  { photo: 'hexane', pos: '25% 50%', title: 'Hexane and Mother Liquor Storage Facilities for Flexi HDPE Plant', text: 'Tecnimont HQC', href: 'projects.html#hexane-storage' },
  { photo: 'suction', pos: '60% 50%', title: 'Floating Suction System for Methyl Ether Storage', text: 'FPG Oleochemicals Sdn Bhd', href: 'projects.html#kuantan-floating-suction' },
];

const body = `
<section class="plain-top"><div class="wrap stack-sections">
  <div>${link('All projects', 'projects.html')}<h1>LNG storage facilities suspended decks</h1><p class="subtitle">${esc(project.title)}</p></div>
  <div class="split-7-5"><div>${cryodeckDrawing()}</div>
    <div class="stack stack-fill"><dl class="facts">${facts.map(([k, v]) => `<div class="card"><dt>${k}</dt><dd>${v}</dd></div>`).join('')}</dl>
    <h2 class="small">About Cryodeck</h2><p>${esc(lists[0][0])}.</p><p>${esc(lists[0][2])}</p><p>${esc(paragraphs[0])}</p>${button('Contact us', '#enquire')}</div></div>
  <div class="photo-row three">${photos.map(([key, alt]) => `<div class="frame">${photo(key, alt, { sizes: '(min-width:620px) 33vw, 100vw' })}${project.photoConfirmed ? '' : tag('Photo to confirm')}</div>`).join('')}</div>
</div></section>
${section(`${headingRow('Related projects', link('All projects', 'projects.html'))}<div class="tile-row">${related.map(tile).join('')}</div>`)}
${section(`<div class="split-4-8"><div class="stack"><h2>Contact us</h2><p>${esc(site.contactIntro)}</p></div>${form({ subject: 'LNG Storage Facilities Suspended Decks' })}</div>`, { tone: 'blue', id: 'enquire' })}`;

export default { file: 'pengerang-suspended-decks.html', section: 'projects.html', title: 'LNG storage facilities suspended decks', description: project.title, body };
