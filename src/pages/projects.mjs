import { projects, esc, photo, tag, button, section, pageTop } from '../lib.mjs';

const intro = 'Covering developments from Upstream to Downstream we are poised to serve clients to ensure delivery of projects and services in Oil & Gas Industry. Below are some of our projects.';

const specialities = { subsea: 'Subsea Production System', fpso: 'Floaters', platform: 'Central Processing Platforms', jetty: 'Jetty developments', tank: 'Tank Terminals', plant: 'Petro-chemical and Refinery Plants' };
const serviceNames = ['Engineering', 'Fabrication', 'Construction', 'Project services'];
const clients = [...new Set(projects.flatMap((p) => p.clients))].sort((a, b) => a.localeCompare(b));

const select = (name, label, options) =>
  `<div class="field"><label for="q-${name}">${label}</label><select id="q-${name}" name="${name}"><option value="">All</option>${options.map(([value, text]) => `<option value="${esc(value)}">${esc(text)}</option>`).join('')}</select></div>`;

// Attribute lists are joined with "|" because client names contain spaces.
const card = (p) => `
<article class="project" id="${p.id}" data-service="${esc(p.services.join('|'))}" data-speciality="${p.specialities.join('|')}" data-client="${esc(p.clients.join('|'))}">
  <div class="project-photo">${p.photo ? photo(p.photo, '', { sizes: '(min-width:960px) 31vw, (min-width:620px) 48vw, 100vw' }) : ''}${p.photo && !p.photoConfirmed ? tag('Photo to confirm') : ''}</div>
  <div class="project-text"><h2>${p.page ? `<a href="${p.page}">${esc(p.title)}</a>` : esc(p.title)}</h2><p>${esc(p.client)}</p>${p.dataSheet ? `<a class="link" href="assets/data-sheets/${p.dataSheet}" target="_blank" rel="noopener" aria-label="Data sheet for ${esc(p.title)} (PDF)">Data sheet (PDF)</a>` : ''}</div>
</article>`;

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
<div class="projects">${projects.map(card).join('')}</div>
<div class="no-projects stack" hidden><h2>No matching projects</h2><p>No project fits all of these filters. Clear them to see all projects.</p>${button('Contact us', 'contact.html')}</div>`)}
${section(`<h2>Project photos</h2><div class="mosaic">${gallery.map(([key, alt, caption, pos]) => `<figure class="tile">${photo(key, alt, { pos, sizes: '(min-width:960px) 45vw, 100vw' })}<figcaption class="tile-text"><strong>${esc(caption)}</strong></figcaption></figure>`).join('')}</div>`, { flush: true, id: 'photos' })}`;

export default { file: 'projects.html', title: 'Our projects', description: intro, body };
