import { site, esc, photo, leader, section, contactDetails, form } from '../lib.mjs';

const body = `
<section class="plain-top"><div class="wrap page-top-title"><h1>Contact us</h1>${leader('title')}<p class="intro">${esc(site.contactIntro)}</p></div></section>
${section(`<div class="split-7-5">${form({ full: true })}<div class="stack stack-fill"><div class="frame">${photo('pair', 'Two Litany workers beside yellow steelwork', { sizes: '(min-width:960px) 40vw, 100vw' })}</div>${contactDetails()}</div></div>`, { tone: 'blue' })}`;

export default { file: 'contact.html', title: 'Contact us', description: `Contact Litany Energy Services in Singapore on ${site.phone} or ${site.email}.`, body };
