// Shared content and HTML helpers used by every page template.
import { readFileSync } from 'node:fs';

const read = (path) => readFileSync(new URL(path, import.meta.url), 'utf8');
const json = (name) => JSON.parse(read(`./content/${name}.json`));

export const site = json('site');
export const services = json('services');
export const cryodeck = json('cryodeck');
export const safety = json('safety');
export const about = json('about');
export const journey = json('journey');
export const projects = json('projects');
export const projectPages = json('project-pages');
const images = json('images');

export const drawing = (name) => read(`./drawings/${name}.svg`);

export const esc = (s) =>
  String(s).replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;').replace(/"/g, '&quot;');

export const tel = (number) => 'tel:' + number.replace('(0)', '').replace(/[^+\d]/g, '');

/** Responsive photo. `sizes` is the CSS width it is shown at; `pos` is its focal point. */
export function photo(key, alt = '', { pos = '', sizes = '100vw', eager = false } = {}) {
  const image = images[key];
  if (!image) throw new Error(`Unknown photo "${key}": add it to src/content/images.json`);
  const [width, height, widths] = image;
  const src = (w) => `assets/img/${key}-${w}.webp`;
  return `<img src="${src(widths.at(-1))}" srcset="${widths.map((w) => `${src(w)} ${w}w`).join(', ')}" sizes="${sizes}" width="${width}" height="${height}" alt="${esc(alt)}"${pos ? ` style="object-position:${pos}"` : ''} ${eager ? 'fetchpriority="high"' : 'loading="lazy"'} decoding="async">`;
}

export const button = (label, href) => `<a class="btn btn-solid" href="${href}">${esc(label)}</a>`;
export const ghost = (label, href) => `<a class="btn btn-line" href="${href}">${esc(label)}</a>`;
export const link = (label, href) => `<a class="link" href="${href}">${esc(label)}</a>`;

/** The leader line and dot used on engineering drawings: the site's one accent. */
export const leader = (size = '') => `<span class="leader${size ? ` leader-${size}` : ''}" aria-hidden="true"></span>`;

export const paragraphs = (list) => list.map((t) => `<p>${esc(t)}</p>`).join('');
export const ruled = (list, cls = '') =>
  `<ul class="ruled${cls ? ` ${cls}` : ''}">${list.map((t) => `<li>${esc(t)}</li>`).join('')}</ul>`;

export const section = (body, { id = '', tone = '', flush = false } = {}) =>
  `<section${id ? ` id="${id}"` : ''} class="section${tone ? ` tone-${tone}` : ''}${flush ? ' flush' : ''}"><div class="wrap">${body}</div></section>`;

export const headingRow = (title, aside = '') => `<div class="heading-row"><h2>${esc(title)}</h2>${aside}</div>`;

/** Inner page opening: photo or film under the menu, then the title on its own band. */
export const pageTop = (title, media, intro = '') => `
<section class="page-top">
  <div class="page-top-media">${media}<div class="shade"></div></div>
  <div class="wrap page-top-title"><h1>${esc(title)}</h1>${leader('title')}${intro ? `<p class="intro">${esc(intro)}</p>` : ''}</div>
</section>`;

/** Tiles for other projects that have their own page, starting after the given one. */
export const relatedTiles = (id) => {
  const at = projectPages.findIndex((p) => p.id === id) + 1;
  return [0, 1, 2].map((i) => projectPages[(at + i) % projectPages.length]).map(({ id: other, title, hero: [key, , pos] }) =>
    tile({ photo: key, pos, title, text: projects.find((p) => p.id === other).client, href: `${other}.html` })).join('');
};

export const enquire = (subject) =>
  section(`<div class="split-4-8"><div class="stack"><h2>Contact us</h2><p>${esc(site.contactIntro)}</p></div>${form({ subject })}</div>`, { tone: 'blue', id: 'enquire' });

export const factList = (facts) =>
  `<dl class="facts">${facts.map(([k, v]) => `<div class="card"><dt>${k}</dt><dd>${v}</dd></div>`).join('')}</dl>`;

export const tag = (label) => `<span class="tag">${esc(label)}</span>`;

export const tile = ({ photo: key, pos, title, text, href, label = '' }) =>
  `<a class="tile" href="${href}">${photo(key, '', { pos, sizes: '(min-width:960px) 45vw, 100vw' })}${label ? tag(label) : ''}<span class="tile-text"><strong>${esc(title)}</strong><span>${esc(text)}</span></span></a>`;

export const contactDetails = () => `
<dl class="contact-details">
  <dt>Phone Number</dt><dd class="phone-numbers">${link(site.phone, tel(site.phone))} / <a class="link" href="${tel(site.phoneAlt)}" aria-label="${site.phoneAlt}">${site.phoneAlt.slice(-3)}</a></dd>
  <dt>Address</dt><dd>${site.address.map(esc).join('<br>')}</dd>
  <dt>Email</dt><dd>${link(site.email, `mailto:${site.email}`)}</dd>
</dl>`;

const field = (name, label, { type = 'text', auto = '', required = true, value = '', area = false } = {}) => {
  const shared = `id="f-${name}" name="${name}"${required ? ` required aria-describedby="e-${name}"` : ''}`;
  const control = area
    ? `<textarea rows="5" ${shared}></textarea>`
    : `<input type="${type}" ${shared}${auto ? ` autocomplete="${auto}"` : ''}${value ? ` value="${esc(value)}"` : ''}>`;
  return `<div class="field"><label for="f-${name}">${label}</label>${control}${required ? `<p class="field-error" id="e-${name}" hidden></p>` : ''}</div>`;
};

/** Contact form. `full` adds the project fields used on the contact page. */
export function form({ full = false, subject = '' } = {}) {
  const extra = !full ? '' : `
    ${field('phone', 'Phone (optional)', { type: 'tel', auto: 'tel', required: false })}
    <div class="field"><label for="f-service">Service needed (optional)</label><select id="f-service" name="service"><option value="">Choose a service</option>${[...services.map((s) => s.title), 'Not sure yet'].map((s) => `<option>${esc(s)}</option>`).join('')}</select></div>
    ${field('location', 'Project location (optional)', { required: false })}`;
  // Files can only be sent once a form endpoint is set; without one the message goes through the visitor's email app.
  const files = !full ? '' : site.formEndpoint
    ? `<div class="field field-wide"><label for="f-file">Scope documents (optional)</label><input id="f-file" name="document" type="file"></div>`
    : `<p class="field-wide">To send drawings or scope documents, attach them to the email that opens when you submit.</p>`;
  return `
<div class="form-area">
  <form class="form" data-form data-email="${site.email}" action="${site.formEndpoint ? esc(site.formEndpoint) : `mailto:${site.email}`}" method="post" enctype="${site.formEndpoint ? 'multipart/form-data' : 'text/plain'}">
    ${field('name', 'Name', { auto: 'name' })}
    ${field('email', 'Email', { type: 'email', auto: 'email' })}
    <div class="${full ? '' : 'field-wide'}">${field('subject', 'Subject', { value: subject })}</div>${extra}
    <div class="field-wide">${field('message', 'Message', { area: true })}</div>${files}
    <div class="field-wide"><button class="btn btn-solid" type="submit">Submit</button><p class="form-status" role="alert" hidden></p></div>
  </form>
  <div class="form-sent" tabindex="-1" hidden><h3></h3><p></p><button class="btn btn-solid" type="button">Send another message</button></div>
</div>`;
}

export const contactBand = () =>
  section(`<div class="contact-band"><div><h2>Contact us</h2><p>${esc(site.contactIntro)}</p></div><div class="buttons">${button('Contact us', 'contact.html')}${ghost(site.phone, tel(site.phone))}</div></div>`, { tone: 'blue' });

export const mediaText = ({ photo: key, alt, pos, title, text, action, flip }) => `
<div class="media-text${flip ? ' flip' : ''}">
  <div class="frame" data-reveal="wipe">${photo(key, alt, { pos, sizes: '(min-width:960px) 45vw, 100vw' })}</div>
  <div class="stack"><h2>${esc(title)}</h2>${leader()}<p class="lead">${esc(text)}</p>${action}</div>
</div>`;

export const cryodeckDrawing = () =>
  `<div class="only-wide">${drawing('cryodeck-section')}</div><div class="only-narrow">${drawing('cryodeck-section-phone')}</div>`;
