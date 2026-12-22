import { site, safety, esc, photo, button, paragraphs, section, pageTop, mediaText } from '../lib.mjs';

const certificates = ['Delivering Excellence with Certainty', 'ICR accredited certification, ISO 45001', 'ICR accredited certification, ISO 9001', 'bizSAFE Star', 'NS Mark'];

const body = `
${pageTop('HSE ZIP', photo('toolbox', 'A site team in overalls and helmets at a briefing beside a crane', { pos: '50% 46%', eager: true }), safety.intro)}
${section(`<div class="split-even lead">${paragraphs(safety.approach)}</div>`)}
${section(`<h2 class="long">Litany Energy ZIP™ implementation, the framework for continuous improvement</h2>
<div class="cards cards-3 roomy">${safety.steps.map((s) => `<div class="card"><h3>${esc(s.title)}</h3><p>${esc(s.text)}</p></div>`).join('')}</div>`, { flush: true })}
<section class="plate"><div class="wrap"><h2>Certifications</h2><div class="certificates">${certificates.map((name, i) => `<img src="assets/img/cert${i + 1}.webp" alt="${name}" loading="lazy">`).join('')}</div></div></section>
${section(mediaText({ photo: 'foundation', alt: 'A worker in a helmet and overalls on a tank foundation', title: 'Contact us', text: site.contactIntro, action: button('Contact us', 'contact.html') }), { tone: 'blue' })}`;

export default { file: 'hse-zip.html', title: 'HSE ZIP', description: safety.intro, body };
