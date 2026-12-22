import { about, esc, tel, photo, ghost, link, paragraphs, ruled, section, pageTop } from '../lib.mjs';

// The leadership section appears once people are added to "leadership" in src/content/about.json:
// { "name": "", "role": "", "photo": "key from images.json" }
const leadership = !about.leadership.length ? '' : section(`<h2>Leadership</h2><div class="cards cards-3 roomy">${about.leadership.map((p) => `<div class="stack"><div class="frame portrait">${photo(p.photo, p.name)}</div><h3>${esc(p.name)}</h3><p>${esc(p.role)}</p></div>`).join('')}</div>`, { id: 'leadership' });

const body = `
${pageTop('About us', photo('pipecrew', 'Litany crew working on piping at a process plant', { pos: '50% 40%', eager: true }))}
${section(`<h2>Company profile</h2><p class="statement">${esc(about.profile[0])}</p>
<div class="media-text top"><div class="frame">${photo('groupt', 'Litany team in overalls and helmets beside a Litany Energy sign', { pos: '50% 40%', sizes: '(min-width:960px) 45vw, 100vw' })}</div><div class="stack"><div class="prose">${paragraphs(about.profile.slice(1))}</div>${ghost('Our journey', 'our-journey.html')}</div></div>`)}
${section(`<div class="split-4-8"><h2>Our specialities</h2><div class="stack stack-fill"><h3>Our Expertise covers Project Developments like:</h3>${ruled(about.specialities, 'one large')}</div></div>`, { tone: 'blue', id: 'specialities' })}
${section(`<h2>Our commitments</h2><div class="cards cards-2 roomy">${about.commitments.map((c) => `<div class="card card-large"><h3>${esc(c.title)}</h3><p>${esc(c.text)}</p></div>`).join('')}</div>`, { id: 'commitments' })}
${section(`<div class="split-4-8"><div class="stack"><h2>Our core values</h2><p>${esc(about.valuesIntro)}</p></div><dl class="terms">${about.values.map((v) => `<div><dt>${esc(v.title)}</dt><dd>${esc(v.text)}</dd></div>`).join('')}</dl></div>`, { tone: 'cobalt', id: 'values' })}
${leadership}
${section(`<div class="split-even"><h2>Our locations</h2><p>${esc(about.locationsIntro)}</p></div>
<div class="cards cards-4">${about.offices.map((o) => `<div class="card"><h3>${esc(o.name)}</h3><p>${o.lines.map(esc).join('<br>')}${o.phone ? `<br>Tel: ${link(o.phone, tel(o.phone))}` : ''}</p></div>`).join('')}</div>`, { tone: 'blue', id: 'locations' })}`;

export default { file: 'about.html', title: 'About us', description: about.profile[0], body };
