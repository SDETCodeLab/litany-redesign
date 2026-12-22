import { projects, cryodeck, esc, button, link, section, headingRow, factList, relatedTiles, enquire, cryodeckDrawing } from '../lib.mjs';

const project = projects.find((p) => p.id === 'pengerang-suspended-decks');
const { lists, paragraphs } = cryodeck;
const facts = [['Client', esc(project.client)], ['Location', 'Pengerang Deep Water Terminal'], ['Scope', 'Engineering, Procurement &amp; Construction'], ['Product', link('Cryodeck', 'cryodeck.html')]];

const body = `
<section class="plain-top"><div class="wrap stack-sections">
  <div>${link('All projects', 'projects.html')}<h1>LNG storage facilities suspended decks</h1><p class="subtitle">${esc(project.title)}</p></div>
  <div class="split-7-5"><div>${cryodeckDrawing()}</div>
    <div class="stack stack-fill">${factList(facts)}
    <h2 class="small">About Cryodeck</h2><p>${esc(lists[0][0])}.</p><p>${esc(lists[0][2])}</p><p>${esc(paragraphs[0])}</p>${button('Contact us', '#enquire')}</div></div>
</div></section>
${section(`${headingRow('Related projects', link('All projects', 'projects.html'))}<div class="tile-row">${relatedTiles(project.id)}</div>`)}
${enquire('LNG Storage Facilities Suspended Decks')}`;

export default { file: 'pengerang-suspended-decks.html', section: 'projects.html', title: 'LNG storage facilities suspended decks', description: project.title, body };
