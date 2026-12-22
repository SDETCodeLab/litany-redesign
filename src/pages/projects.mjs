import { projects, esc, photo, drawing, button, section, pageTop } from '../lib.mjs';

const intro = 'Covering developments from Upstream to Downstream we are poised to serve clients to ensure delivery of projects and services in Oil & Gas Industry. Below are some of our projects.';

const specialities = { subsea: 'Subsea Production System', fpso: 'Floaters', platform: 'Central Processing Platforms', jetty: 'Jetty developments', tank: 'Tank Terminals', plant: 'Petro-chemical and Refinery Plants' };
const serviceNames = ['Engineering', 'Fabrication', 'Construction', 'Project services'];
const clients = [...new Set(projects.flatMap((p) => p.clients))].sort((a, b) => a.localeCompare(b));

const select = (name, label, options) =>
  `<div class="field"><label for="q-${name}">${label}</label><select id="q-${name}" name="${name}"><option value="">All</option>${options.map(([value, text]) => `<option value="${esc(value)}">${esc(text)}</option>`).join('')}</select></div>`;

// Attribute lists are joined with "|" because client names contain spaces.
const attributes = (p) => `id="${p.id}" data-service="${esc(p.services.join('|'))}" data-speciality="${p.specialities.join('|')}" data-client="${esc(p.clients.join('|'))}"`;
const arrow = '<svg aria-hidden="true" width="22" height="14" viewBox="0 0 22 14"><path d="M0 7h20M14 1l6 6-6 6" fill="none" stroke="currentColor" stroke-width="2"/></svg>';

// Projects with their own page are cards; the whole card opens the page.
const paged = projects.filter((p) => p.page);
const card = (p) => {
  const image = p.photo && p.photoConfirmed ? photo(p.photo, '', { sizes: '(min-width:960px) 31vw, (min-width:620px) 48vw, 100vw' }) : '';
  return `
<article class="project project-card${image ? '' : ' project-wide'}" ${attributes(p)}>
  <div class="project-photo">${image || drawing('cryodeck-section').replace('<svg ', '<svg preserveAspectRatio="xMidYMid slice" ')}</div>
  <div class="project-text"><h2><a href="${p.page}">${esc(p.title)}</a></h2><p>${esc(p.client)}</p><span class="project-more" aria-hidden="true">View project ${arrow}</span></div>
</article>`;
};
const row = (p) => `<article class="project project-row" ${attributes(p)}><h3>${esc(p.title)}</h3><p>${esc(p.client)}</p></article>`;

const gallery = [
  ['loadout', 'Boat landing frames lying in a fabrication yard', 'Kaombo Norte FPSO Crew Boat Landing Structures', '50% 55%'],
  ['ring', 'Looking down into a tank shell with workers on the floor', 'Flexi HDPE Plant for PETROCHEM Project', '50% 40%'],
  ['foundation', 'A worker on a circular tank foundation', 'Slop Oil Storage Facilities for Petronas RAPID Project', '60% 50%'],
  ['nightrack', 'Litany crew working on a pipe rack at night under floodlights', 'Norman Process Oil Plant Pipeline Tanjung Langsat Port', '50% 50%'],
  ['tankfarm', 'Workers beside pipework and silver storage tanks', 'Norman Process Oil (Orgkhim) Plant OSBL Piping', '40% 60%'],
  ['crane', 'A floating crane lifting a boat landing', 'Kaombo Norte FPSO Crew Boat Landing Structures', '50% 40%'],
];

const body = `
${pageTop('Our projects', photo('aerial', 'A process plant under construction seen from the air, with two storage tanks', { pos: '50% 55%', eager: true }), intro)}
${section(`
<form class="filters" data-filters>${select('service', 'Service', serviceNames.map((s) => [s, s]))}${select('speciality', 'Speciality', Object.entries(specialities))}${select('client', 'Client', clients.map((c) => [c, c]))}<button class="btn btn-line" type="reset">Clear filters</button></form>
<p class="filter-count" role="status">Showing ${projects.length} of ${projects.length} projects</p>
<div class="projects" data-project-group>${paged.map(card).join('')}</div>
<div class="stack stack-fill more-projects" data-project-group><h2>More projects</h2><div class="project-rows">${projects.filter((p) => !p.page).map(row).join('')}</div></div>
<div class="no-projects stack" hidden><h2>No matching projects</h2><p>No project fits all of these filters. Clear them to see all projects.</p>${button('Contact us', 'contact.html')}</div>`)}
${section(`<h2>Project photos</h2><div class="mosaic">${gallery.map(([key, alt, caption, pos]) => `<figure class="tile">${photo(key, alt, { pos, sizes: '(min-width:960px) 45vw, 100vw' })}<figcaption class="tile-text"><strong>${esc(caption)}</strong></figcaption></figure>`).join('')}</div>`, { flush: true, id: 'photos' })}`;

export default { file: 'projects.html', title: 'Our projects', description: intro, body };
