# NOVUS GT-1 banner and landing page

The NOVUS GT-1 animated banner and the landing page its button opens. Plain HTML, CSS and JavaScript, with no build step.

- **Banner (front page):** https://shua-ro.github.io/novus-site/
- **Landing page:** https://shua-ro.github.io/novus-site/lineup

## Files

| File | What it is |
| --- | --- |
| `index.html` | The animated banner. "Explore the lineup" opens the landing page |
| `lineup.html` | The landing page |
| `styles.css` | All the styling |
| `main.js` | Paint picker, colour tour, editions table, counting numbers, test drive form |
| `assets/` | The car in five paints, three close-ups, the logo and the banner video |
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

Open `index.html` (the banner) or `lineup.html` (the landing page) in a browser, or serve the folder with any static server.

## Notes

- Edition names, figures and prices are placeholders. Change them in the `EDITIONS` list at the top of `main.js`.
