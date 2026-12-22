# Litany Energy website

A responsive, static website for Litany Energy Services. The pages run without a server or framework, so they can be opened directly or hosted on GitHub Pages or any web host.

## Pages

| Page | File |
| --- | --- |
| Home | `index.html` |
| About us | `about.html` |
| Our journey | `our-journey.html` |
| Our services | `services.html` |
| Cryodeck and tank storage products | `cryodeck.html` |
| Our projects | `projects.html` |
| Project: Pengerang suspended decks | `pengerang-suspended-decks.html` |
| Six more project pages | `kaombo-boat-landings.html`, `rapid-slop-oil.html`, `hexane-storage.html`, `kuantan-floating-suction.html`, `tanjung-langsat-pipeline.html`, `osbl-piping.html` |
| HSE ZIP | `hse-zip.html` |
| Contact us | `contact.html` |
| Page not found | `404.html` |

## View it

Open `index.html` in a browser, or serve the folder:

```sh
python3 -m http.server 8000
```

## Change it

The HTML files in the project root are generated, so edit the sources in `src/` and rebuild:

```sh
node build.mjs
```

It needs Node 20 or later and has nothing to install. The build stops if a page links to a page, anchor or file that does not exist.

- `src/content/*.json`: text, projects, offices, timeline and contact details
- `src/pages/*.mjs`: one template for each page
- `src/layout.mjs`: header, menus and footer
- `src/lib.mjs`: shared building blocks such as photos, forms and tiles
- `src/drawings/*.svg`: Cryodeck and tank section drawings
- `css/site.css` and `js/site.js`: styles and behaviour, edited directly

### Common changes

- **Add a project:** add an entry to `src/content/projects.json`. The project count updates by itself.
- **Give a project its own page:** add an entry with the same `id` to `src/content/project-pages.json`, then set the project's `page` to `<id>.html`, its `photo`, and `photoConfirmed` to `true`. Projects without a page are listed under More projects.
- **Unconfirmed photos:** a project's `photo` is only shown once `photoConfirmed` is `true`.
- **Add a photo:** put WebP files named `name-<width>.webp` in `assets/img/`, then list the width, height and available widths in `src/content/images.json`.
- **Add leadership profiles:** fill the `leadership` list in `src/content/about.json` with `name`, `role` and `photo`. The section then appears on About us.
- **Receive the contact form directly:** set `formEndpoint` in `src/content/site.json` to a form service or your own endpoint that accepts a POST. A document upload field then appears on the contact page. While it is empty, submitting opens the visitor's email app with the message filled in.

## Media

The home film joins the two site clips from the earlier design, with the sound removed, and `our-journey.html` uses the tank roof clip alone. The full-size originals are in this repository's history, under `assets/videos/` in commit `336ec41`.

Fonts are Sofia Sans and Sofia Sans Condensed, used under the SIL Open Font License (`assets/fonts/OFL.txt`).
