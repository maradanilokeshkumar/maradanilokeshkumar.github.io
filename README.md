# Maradani Lokesh Kumar

Banking ETL and data operations portfolio. Four anonymized case studies cover data separation, production support and reconciliation, offer platform upgrades, and legacy file delivery.

Based in Mexico City. Permanent resident of Mexico. My experience includes direct client support, L3 incident triage, release validation and team training. Certifications include GitHub Copilot, GitHub Foundations and Google Cloud Certified Generative AI Leader.

## Preview

Open `index.html` directly. For an HTTP preview, run `python3 -m http.server 8080 --bind 127.0.0.1` in this directory and visit [the local site](http://127.0.0.1:8080/). The hosted page offers a résumé download. A local file preview opens the PDF for viewing.

The site uses HTML, CSS, vanilla JavaScript and a local copy of Inter under the SIL Open Font License. It has no build step, analytics, third-party scripts or contact backend.

Light mode is the default. A visitor’s explicit theme choice is saved on that device. The portrait and Mexico City illustration fade in on arrival. The caption shows local time in Mexico City. Case studies have selectable flow stages. The site respects the device’s reduced motion setting.

## Public files

| Path | Purpose |
| --- | --- |
| `index.html` | Public text, case studies, technical examples, links and metadata |
| `style.css` | Layout, themes, print and reduced motion |
| `script.js` | Navigation, time display, filtering, case dialogs and synthetic comparison |
| `assets/images/profile.jpg` | Portrait |
| `assets/images/*.svg` | Mexico City skyline and four case study illustrations |
| `assets/images/social-preview.png` | 1200 × 630 link preview |
| `assets/resume/resume.pdf` | Highlighted one-page public résumé |
| `assets/fonts/` | Inter variable font and license |
| `assets/icons/` | Site and touch icons |
| `.nojekyll` | Static hosting marker |

## GitHub Pages

Use the contents of the public ZIP at the root of the repository that serves [the portfolio](https://maradanilokeshkumar.github.io/). Keep the folder structure. Replace the old PDF at the same path. Uploading a new version does not erase previously shared files or Git history. Keep drafts, working notes and source screenshots out of the repository.

For a different domain, change the canonical URL, social image addresses and Person metadata together. Keep local paths relative. Check the deployed résumé, portrait, LinkedIn preview and the [featured case](https://maradanilokeshkumar.github.io/#project-data-separation) after publishing.

## Editing

- To add a case, duplicate an article inside `.cases`. Give it a unique `project-` ID, keep its summary and detailed text together, and choose a filter group and a local SVG illustration. Add a filter button if you introduce a new group. Each flow step uses a data-note attribute for its explanation. The first study has a custom exercise that should only appear once.
- Update roles in `.timeline`. Review the headline, contact copy, experience figure, summary, structured data, preview graphic and résumé at the same time.
- Update credentials in `.certs`. Include dates only when known. Never use a general course description as a personal verification link.
- To replace the portrait, use a vertical JPG with the face centered and a dark background. Check the crop on a phone. Update the separate sharing graphic as well.
- Replace the PDF with a public copy only. Increase the version query on changed assets in `index.html` to avoid cached versions.
- Keep the client and internal systems anonymous. Use fictional examples. Describe individual implementation, guidance and team contributions separately.

Before sharing, test the menu, filters, search, direct case links, Escape, download, email, phone links and both themes. Review every public contact detail.
