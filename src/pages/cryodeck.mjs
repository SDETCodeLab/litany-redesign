import { cryodeck, drawing, cryodeckDrawing, esc, photo, button, ghost, leader, paragraphs, ruled, section, pageTop } from '../lib.mjs';

const { headings, lists, loads, paragraphs: text } = cryodeck;
const detail = (key, alt) => `<div class="frame">${photo(key, alt, { sizes: '(min-width:960px) 25vw, 50vw' })}</div>`;
const cards = (items, cls) => `<dl class="cards ${cls}">${items.map((x) => `<div class="card"><dt>${esc(x.term)}</dt><dd>${esc(x.text)}</dd></div>`).join('')}</dl>`;

const body = `
${pageTop('Cryodeck and tank storage products', photo('hexane', 'White hexane storage tanks with stairs and walkways between them', { pos: '50% 40%', eager: true }))}
${section(`
<div class="split-4-8"><h2>About Cryodeck</h2>${ruled(lists[0], 'one large')}</div>
${cryodeckDrawing()}
<div class="photo-row">${detail('coil', 'Two workers handling a coil of aluminium sheet on site')}${detail('hangers', 'Hangers above a suspended deck')}${detail('bolts', 'Lock bolts along an aluminium deck joint')}${detail('deckfloor', 'The finished deck surface under a tank roof')}</div>
<div class="split-4-8 space-above" id="why-cryodeck"><h2>Why Cryodeck</h2>${ruled(lists[1])}</div>`)}
${section(`<h2>Cryodeck engineering</h2>
<h3>${esc(headings[0])}</h3>${cards(loads.slice(0, 4), 'cards-4')}
<h3>${esc(headings[1])}</h3>${cards(loads.slice(4), 'cards-3')}
<div class="split-even"><div class="prose">${paragraphs(text.slice(0, 3))}</div><div class="prose">${paragraphs([text[3]])}</div></div>
<div class="buttons">${button('Contact us', 'contact.html')}${ghost('Pengerang suspended decks', 'pengerang-suspended-decks.html')}</div>`, { tone: 'cobalt', id: 'cryodeck-engineering' })}
${section(`<div class="split-even"><h2>Tank storage products</h2><div class="prose lead">${paragraphs(text.slice(4))}</div></div>
<div class="tank-pair"><div class="drawing-plate">${drawing('tank-section')}</div><div class="fill">${photo('roof', 'Two workers on ladders fitting an aluminium geodesic roof', { sizes: '(min-width:960px) 45vw, 100vw' })}</div></div>
<div class="tank-level" data-level="mid">
  <div class="tank-level-art"><img data-for="mid" src="assets/img/tankmid.webp" width="1200" height="912" alt="Section through a storage tank with a floating roof resting on the liquid" loading="lazy"><img data-for="low" src="assets/img/tanklow.webp" alt="" loading="lazy"><img data-for="high" src="assets/img/tankhigh.webp" alt="" loading="lazy"></div>
  <div class="stack"><h3>${esc(headings[2])}</h3>${leader()}<p id="level-label">Liquid level</p><div class="segmented" role="group" aria-labelledby="level-label"><button type="button" value="low" aria-pressed="false">Low</button><button type="button" value="mid" aria-pressed="true">Half full</button><button type="button" value="high" aria-pressed="false">Full</button></div></div>
</div>
<h3>${esc(headings[3])}</h3>${ruled(lists[2])}`, { tone: 'blue', id: 'tank-storage' })}`;

export default { file: 'cryodeck.html', title: 'Cryodeck and tank storage products', description: 'Cryodeck suspended insulation support decks for LNG tanks, and storage tankage equipment for above ground vertical storage tanks.', body };
