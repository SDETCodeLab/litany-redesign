import { journey, projects, esc, photo, leader, ghost, section, pageTop, contactBand } from '../lib.mjs';

const film = `<video data-film data-src="assets/video/roof-lift.mp4" poster="assets/img/roof-lift-1800.webp" loop muted playsinline preload="none" style="object-position:50% 30%" aria-label="A crane lowering a tank roof into place"></video>`;

const body = `
${pageTop('Our journey', film)}
<div class="wrap film-control"><button type="button" class="text-button" data-motion-toggle>Pause film</button></div>
${section(`<p class="statement">${esc(journey.lede)}</p>
<div class="media-text">
  <div class="frame">${photo('site-walk', 'Five site staff in helmets and overalls walking past a building under construction', { pos: '45% 50%', sizes: '(min-width:960px) 45vw, 100vw' })}</div>
  <div class="stack"><p class="lead">${esc(journey.intro)}</p>${ghost('Company profile', 'about.html')}</div>
</div>`)}
${section(`<h2>Our history – continuous growth</h2>
<ol class="timeline">${journey.timeline.map((step) => `
  <li><p class="timeline-years">${step.years}</p><div class="timeline-body"><h3>${esc(step.title)}</h3>${step.note ? `<p>${esc(step.note)}</p>` : ''}<ul>${step.items.map((item) => `<li>${esc(item)}</li>`).join('')}</ul></div></li>`).join('')}
</ol>`, { tone: 'cobalt', id: 'history' })}
${section(`<div class="split-4-8"><h2>Diversified landscape</h2><div class="stack"><p class="lead">Our comprehensive project portfolio across multiple industries and regions</p>${ghost(`All ${projects.length} projects`, 'projects.html')}</div></div>`)}
${contactBand()}`;

export default { file: 'our-journey.html', section: 'about.html', title: 'Our journey', description: journey.lede, body };
