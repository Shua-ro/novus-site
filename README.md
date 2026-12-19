# NOVUS GT-1 banner and landing page

The NOVUS GT-1 animated banner and the landing page its button opens. The banner is made in Adobe Animate and published as HTML5 Canvas. The landing page is plain HTML, CSS and JavaScript, with no build step.

- **Banner (front page):** https://shua-ro.github.io/novus-site/
- **Landing page:** https://shua-ro.github.io/novus-site/lineup

## Files

| File | What it is |
| --- | --- |
| `index.html` | The animated banner, published from Adobe Animate as HTML5 Canvas. "Explore the lineup" opens the landing page |
| `Novus_canvas.js` | The banner animation, exported by Animate |
| `images/` | The banner's image sheets, exported by Animate |
| `libs/` | CreateJS, the library Animate's Canvas export runs on |
| `lineup.html` | The landing page |
| `styles.css` | All the styling |
| `main.js` | Paint picker, colour tour, editions table, counting numbers, test drive form |
| `assets/` | The car in five paints, three close-ups and the logo |
| `vercel.json` | Settings for the Vercel copy of the site |

## What the page does

- **Showroom:** the car is lit by its own paint colour. The paints change every 5 seconds, like the banner, until a visitor picks one.
- **Paint picker:** choosing a paint swaps the car and counts the specs to the new figures.
- **Editions table:** compares the five editions. The figures count up as each row scrolls into view.
- **Motion:** the light follows the mouse, the car drives off as you scroll, and the close-ups zoom into frame. All motion turns off when the device asks for reduced motion.
- **Test drive form:** checks the name and email. It's a static site, so nothing is sent.

## Opening a specific edition on the landing page

| Link | Opens on |
| --- | --- |
| `lineup.html` | Solar (gold), with the colour tour running |
| `?edition=solar`, `ember`, `lunar`, `neon` or `pulse` | That edition, tour off |
| `#editions` | The comparison table |
| `#test-drive` | The test drive form |

## Running it locally

Serve the folder with any static server and open `index.html` (the banner) or `lineup.html` (the landing page). The banner loads its images with JavaScript, so some browsers block it when opened straight from the file system.

## Notes

- Edition names, figures and prices are placeholders. Change them in the `EDITIONS` list at the top of `main.js`.
