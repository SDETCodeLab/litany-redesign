import { button, ghost, leader } from '../lib.mjs';

const body = `
<section class="plain-top"><div class="wrap page-top-title"><h1>Page not found</h1>${leader('title')}<p class="intro">This address does not match a page on the site. It may have moved.</p><div class="buttons">${button('Home', 'index.html')}${ghost('Our projects', 'projects.html')}</div></div></section>`;

export default { file: '404.html', title: 'Page not found', description: 'Page not found', body };
