// The frame around every page: head, header, menus, footer and the phone action bar.
import { site, services, esc, tel, button, ghost } from './lib.mjs';

const groups = [
  ['About us', [['Company profile', 'about.html'], ['Our journey', 'our-journey.html'], ['Our specialities', 'about.html#specialities'], ['Our commitment', 'about.html#commitments'], ['Our core values', 'about.html#values'], ['Our locations', 'about.html#locations']]],
  ['Our services', [...services.map((s) => [s.title, `services.html#${s.id}`]), ['Our solutions', 'services.html#solutions'], ['HSE ZIP', 'hse-zip.html']]],
  ['Cryodeck', [['About Cryodeck', 'cryodeck.html'], ['Why Cryodeck', 'cryodeck.html#why-cryodeck'], ['Cryodeck engineering', 'cryodeck.html#cryodeck-engineering'], ['Tank storage products', 'cryodeck.html#tank-storage']]],
  ['Projects', [['Our projects', 'projects.html'], ['Project photos', 'projects.html#photos'], ['Contact us', 'contact.html']]],
];

const nav = [
  ['About us', 'about.html'],
  ['Our services', 'services.html'],
  ['Cryodeck', 'cryodeck.html'],
  ['Projects', 'projects.html'],
  ['HSE ZIP', 'hse-zip.html'],
];

const columns = () =>
  groups.map(([title, links]) => `<div><p class="menu-title">${title}</p><ul>${links.map(([label, href]) => `<li><a href="${href}">${esc(label)}</a></li>`).join('')}</ul></div>`).join('');

const logo = '<img src="assets/logo.svg" width="175" height="93" alt="Litany Energy">';

export function layout({ file, title, description, section, body }) {
  const current = (href) => (href === file ? ' aria-current="page"' : href === section ? ' aria-current="true"' : '');
  return `<!doctype html>
<html lang="en-GB">
<head>
<meta charset="utf-8">
<meta name="viewport" content="width=device-width, initial-scale=1">
<title>${esc(title)} | Litany Energy</title>
<meta name="description" content="${esc(description)}">
<meta name="theme-color" content="#001A57">
<meta property="og:title" content="${esc(title)} | Litany Energy">
<meta property="og:description" content="${esc(description)}">
<meta property="og:type" content="website">
<link rel="icon" href="assets/favicon.svg" type="image/svg+xml">
<link rel="preload" href="assets/fonts/sofia-sans-latin-wght-normal.woff2" as="font" type="font/woff2" crossorigin>
<link rel="stylesheet" href="css/site.css">
<script>document.documentElement.classList.add('js')</script>
<script src="js/site.js" defer></script>
</head>
<body>
<a class="skip" href="#main">Skip to content</a>
<header class="header">
  <div class="wrap header-bar">
    <a class="header-logo" href="index.html">${logo}</a>
    <div class="header-links">
      <p><a href="${tel(site.phone)}">${site.phone}</a><a href="mailto:${site.email}">${site.email}</a></p>
      <nav aria-label="Main">${nav.map(([label, href]) => `<a href="${href}"${current(href)}>${label}</a>`).join('')}<button type="button" class="mega-toggle" aria-expanded="false" aria-controls="mega">All pages<svg aria-hidden="true" width="12" height="8" viewBox="0 0 12 8"><path d="M1 1l5 5 5-5" fill="none" stroke="currentColor" stroke-width="2"/></svg></button>${ghost('Contact us', 'contact.html')}</nav>
    </div>
    <button type="button" class="btn btn-line menu-toggle" aria-expanded="false" aria-controls="menu">Menu</button>
  </div>
  <div class="mega" id="mega" hidden><nav class="wrap menu-columns" aria-label="All pages">${columns()}</nav></div>
</header>
<nav class="menu" id="menu" aria-label="Main menu" hidden><div class="wrap">
  ${[nav[0], ['Our journey', 'our-journey.html'], ...nav.slice(1)].map(([label, href]) => `<a href="${href}"${href === file ? ' aria-current="page"' : ''}>${label === 'Cryodeck' ? 'Cryodeck and tank storage products' : label}</a>`).join('')}
  <div class="menu-actions">${button('Contact us', 'contact.html')}${ghost(site.phone, tel(site.phone))}</div>
</div></nav>
<main id="main">${body}</main>
<footer class="footer">
  <div class="wrap">
    <div class="footer-top">
      <div class="stack">
        <div class="footer-logo">${logo}</div>
        <p>${site.address.map(esc).join('<br>')}</p>
        <p>${esc(site.tagline)}</p>
        ${ghost('Contact us', 'contact.html')}
      </div>
      <nav class="menu-columns" aria-label="Footer">${columns()}</nav>
    </div>
    <div class="footer-base"><span>© Copyright Litany Energy. All Rights Reserved</span><a href="${tel(site.phone)}">${site.phone}</a><a href="mailto:${site.email}">${site.email}</a></div>
  </div>
</footer>
<div class="action-bar">${ghost('Call', tel(site.phone))}${button('Contact us', 'contact.html')}</div>
</body>
</html>
`;
}
