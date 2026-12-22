import { site, about, services, safety, cryodeck, projects, esc, photo, button, ghost, link, leader, section, headingRow, tile, contactDetails, form, mediaText } from '../lib.mjs';

const slides = [
  ['hangers', 'Rows of steel hangers above an aluminium suspended deck', 'LNG Storage Facilities Suspended Decks', 'Dialog/OTEC', 'pengerang-suspended-decks.html', '50% 50%'],
  ['boatyard', 'Two red and black boat landing structures standing on a quay', 'Kaombo Norte FPSO Crew Boat Landing Structures', 'Saipem SA', 'projects.html#kaombo-boat-landings', '50% 34%'],
  ['slop', 'White slop oil storage tanks', 'Slop Oil Storage Facilities for Petronas RAPID Project', 'TOYO/TTCL', 'projects.html#rapid-slop-oil', '30% 50%'],
  ['jettyrun', 'Insulated pipes running along a jetty', 'Norman Process Oil Plant Pipeline Tanjung Langsat Port', 'Orgkhim Biochemical', 'projects.html#tanjung-langsat-pipeline', '50% 82%'],
  ['rack', 'Pipework on a steel rack beside storage tanks', 'Norman Process Oil (Orgkhim) Plant OSBL Piping', 'Orgkhim Biochemical', 'projects.html#osbl-piping', '60% 50%'],
];

const serviceCards = [
  ['model', '50% 50%', 'At Litany Energy, we believe that firm foundation is the key.'],
  ['shop', '50% 60%', 'Litany Energy Services as an Organization comes with extensive experience of Fabrication Services supporting projects as part of EPC work scope or build to print concept.'],
  ['shell', '60% 60%', 'Litany Energy has the ability to support construction by undertaking full responsibility of full or part of structures and facilities under construction.'],
  ['meeting', '50% 50%', 'Risk based execution management approach with systematic review and selection of preferred options.'],
  ['joint', '50% 50%', 'On Site Machining for flange Serration/Cold Cutting/Bevelling etc.'],
];

const stats = [
  [String(projects.length), 'projects', 'projects.html'],
  ['4', 'industries served', 'about.html'],
  [String(services.length), 'services', 'services.html'],
  [String(about.offices.length), 'locations', 'about.html#locations'],
  ['80″ OD', 'site flange facing range', 'services.html#joint-integrity'],
];

const specialities = [
  ['steel', '40% 50%', 'Subsea Production System', 'Manifolds, Templates, Inline Structures, Pipeline End Terminations, Tie-in Spools and Jumpers', 'Supply of Installation Aids for Kaombo Field Development', 'projects.html#kaombo-installation-aids'],
  ['boatlift', '50% 50%', 'Floaters', 'Spars, FPSOs, FSO, FRU', 'Kaombo Norte FPSO Crew Boat Landing Structures', 'projects.html#kaombo-boat-landings'],
  ['offshore', '32% 50%', 'Central Processing Platforms', 'Wellheads Decks and Platforms, Jackets', 'Battery Handling System Living Quarters – Kaombo Field Development', 'projects.html#kaombo-battery-handling'],
  ['jettyrun', '50% 80%', 'Jetty developments', 'Tank Terminals, Receiving Stations, Jetty developments', 'Norman Process Oil Plant Pipeline Tanjung Langsat Port', 'projects.html#tanjung-langsat-pipeline'],
  ['tankfarm', '30% 50%', 'Tank Terminals', 'Tank Terminals, Receiving Stations, Jetty developments', 'LNG Storage Facilities Suspended Decks – Dialog/OTEC', 'pengerang-suspended-decks.html'],
  ['rack', '60% 50%', 'Petro-chemical and Refinery Plants', 'Development and Maintenance', 'Slop Oil Storage Facilities for Petronas RAPID Project', 'projects.html#rapid-slop-oil'],
];

const featured = [
  { photo: 'boatyard', pos: '50% 40%', label: 'Floaters', title: 'Pursuit Marketing and EPC management – Kaombo Norte FPSO Crew Boat Landing Structures', text: 'Saipem SA', href: 'projects.html#kaombo-boat-landings' },
  { photo: 'slop', pos: '30% 50%', label: 'Tank Terminals', title: 'Slop Oil Storage Facilities for Petronas RAPID Project', text: 'TOYO/TTCL', href: 'projects.html#rapid-slop-oil' },
  { photo: 'hexane', pos: '25% 50%', label: 'Tank Terminals', title: 'Hexane and Mother Liquor Storage Facilities for Flexi HDPE Plant', text: 'Tecnimont HQC', href: 'projects.html#hexane-storage' },
  { photo: 'pipeline', pos: '50% 70%', label: 'Jetty developments', title: 'Norman Process Oil Plant Pipeline Tanjung Langsat Port', text: 'Orgkhim Biochemical', href: 'projects.html#tanjung-langsat-pipeline' },
  { photo: 'rack', pos: '70% 50%', label: 'Refinery Plants', title: 'Norman Process Oil (Orgkhim) Plant OSBL Piping', text: 'Orgkhim Biochemical', href: 'projects.html#osbl-piping' },
  { photo: 'suction', pos: '60% 50%', label: 'Tank Terminals', title: 'Floating Suction System for Methyl Ether Storage', text: 'FPG Oleochemicals Sdn Bhd', href: 'projects.html#kuantan-floating-suction' },
];

const clients = [['dialog', 'Dialog'], ['orgkhim', 'Orgkhim'], ['petronas', 'Petronas'], ['saipem', 'Saipem'], ['ttcl', 'TTCL'], ['tns', 'Thai Nippon Steel'], ['tecnimont', 'Tecnimont HQC'], ['total', 'Total'], ['toyo', 'Toyo']];

const body = `
<section class="hero">
  <div class="hero-media">
    <video data-film data-src="assets/video/home-film.mp4" data-src-small="assets/video/home-film-small.mp4" poster="assets/img/home-film-poster.webp" loop muted playsinline preload="none" aria-label="Litany at sea and on site: a production ship, a crane lowering a tank roof into place, steel pipe spools, a crew walking across site, night welding on a pipe rack, a plant under construction from above, and storage tanks"></video>
    <div class="shade"></div>
  </div>
  <div class="wrap">
    <div class="hero-panel">
      <h1>Welcome<br>to Litany</h1>${leader('hero')}
      <div class="hero-columns">
        <div class="stack">
          <p class="hero-tagline">${esc(site.tagline)}</p>
          <div class="buttons">${button('Contact us', 'contact.html')}${ghost('Our projects', 'projects.html')}</div>
        </div>
        <div class="carousel" role="group" aria-roledescription="carousel" aria-label="Selected projects">
          <div class="carousel-window"><div class="carousel-track">${slides.map(([key, alt, title, client, href, pos], i) => `<a class="slide" href="${href}">${photo(key, alt, { pos, sizes: '400px', eager: i === 0 })}<span class="slide-text"><strong>${esc(title)}</strong><span>${esc(client)}</span></span></a>`).join('')}</div></div>
          <div class="carousel-controls"><div class="dots">${slides.map(([, , title]) => `<button type="button" aria-label="Show ${esc(title)}"><span></span></button>`).join('')}</div><button type="button" class="text-button" data-motion-toggle>Pause motion</button></div>
        </div>
      </div>
    </div>
  </div>
</section>
${section(`<div class="stack stack-wide">${leader('wide')}<p class="statement">${esc(about.profile[0])}</p>${ghost('Company profile', 'about.html')}</div>`)}
<section><div class="wrap stack-sections">
  ${headingRow('Our services', link('All services', 'services.html'))}
  <div class="service-cards">${services.map((s, i) => `<a class="service-card" data-reveal="rise" href="services.html#${s.id}"><span class="service-photo">${photo(serviceCards[i][0], '', { pos: serviceCards[i][1], sizes: '(min-width:960px) 20vw, 112px' })}</span><span class="service-text"><strong>${esc(s.title)}</strong><span>${esc(serviceCards[i][2])}</span></span></a>`).join('')}</div>
  <div class="stats">${stats.map(([n, label, href]) => `<a href="${href}"><strong data-count>${n}</strong><span>${label}</span></a>`).join('')}</div>
</div></section>
<section class="specialities">
  <div class="wrap"><h2>Our specialities</h2><p class="lead">Our Expertise covers Project Developments like:</p></div>
  <div class="panels">${specialities.map(([key, pos, title, text, project, href], i) => `
    <div class="panel-item${i === 4 ? ' is-open' : ''}" data-reveal="up">${photo(key, '', { pos, sizes: '(min-width:960px) 34vw, 100vw' })}
      <h3><button type="button" aria-expanded="${i === 4}" aria-controls="speciality-${i}">${esc(title)}</button></h3>
      <div class="panel-detail" id="speciality-${i}">${leader()}<p>${esc(text)}</p><p>${link(project, href)}</p></div>
    </div>`).join('')}</div>
</section>
${section(`${headingRow('Our projects', link(`All ${projects.length} projects`, 'projects.html'))}<div class="mosaic">${featured.map(tile).join('')}</div>`)}
<section class="plate"><div class="wrap"><h2>Who we have worked for</h2><div class="clients">${clients.map(([key, name]) => `<img src="assets/img/client-${key}.webp" alt="${name}" loading="lazy">`).join('')}</div></div></section>
${section(`<div class="stack-features">
  ${mediaText({ photo: 'crew', alt: 'Three Litany workers in white overalls walking towards tanks under construction', pos: '46% 50%', title: 'HSE ZIP', text: safety.intro, action: ghost('HSE ZIP', 'hse-zip.html') })}
  ${mediaText({ photo: 'roof', alt: 'Two workers on ladders fitting an aluminium geodesic roof', title: 'Tank storage products', text: cryodeck.paragraphs[4], action: ghost('Tank storage products', 'cryodeck.html#tank-storage'), flip: true })}
  </div>`)}
${section(`<div class="split-4-8"><div class="stack"><h2>Contact us</h2><p>${esc(site.contactIntro)}</p>${contactDetails()}</div>${form()}</div>`, { tone: 'blue', id: 'contact' })}`;

export default {
  file: 'index.html',
  title: 'Engineering, procurement and construction',
  description: about.profile[0],
  body,
};
