# NOVUS GT-1 site

The landing page for the NOVUS banner's "Explore the lineup" button. Live at https://novus-site-amber.vercel.app. Plain HTML, CSS and JS, no build step.

```
index.html   page
styles.css   styles (design notes at the top)
main.js      showroom hero, colour tour, editions table, test drive form
assets/      the car in five paints, three close-ups, the logo
vercel.json  clean URLs and caching for /assets
```

## Design

The page is built around one idea: the showroom from the banner.

- **Hero:** a dark room lit by the car's own paint colour. The light leans slightly toward the pointer. The paints cycle every 5 seconds, like the banner, with a light sweep across the body, until the visitor picks one. A visible control pauses the tour, and it also pauses when the hero is off screen. The paint light is attached to the car, not the page, so it stays under the car at every window size.
- **Motion:** a new paint rolls in, the specs count to their new figures, and the car leans toward the pointer. Scrolling drives the car off, stretches each heading to the wide cut, slides the table rows in and opens the close-ups like a camera. Scroll-linked parts need a browser with scroll timelines (Chrome, Edge, Brave, Safari 26); elsewhere the page is simply still. Everything is off with reduced motion.
- **Everything else is quiet:** one type family (Archivo), with its expanded width for headings like the badging on the car. Teal is used only for the main action. Editions are compared in a real table, and the shared features are shown with close-ups of the car instead of icons.
- **Accessibility:** colours are a radio group with arrow-key support, focus is visible, and reduced motion turns off the intro, the tour and the pointer light.

## Links into the page

| Link | Opens on |
| --- | --- |
| `/` | Solar (gold), with the colour tour running |
| `?edition=solar`, `ember`, `lunar`, `neon`, `pulse` | that edition, tour off |
| `#editions` | the comparison table |
| `#test-drive` | the test drive form |

## Deploy

From this folder:

```
npx vercel --prod
```

The GitHub repo isn't connected to Vercel yet, so pushes don't deploy on their own. To connect it, give Vercel's GitHub app access to `novus-site`, then run `npx vercel git connect`.

## Notes

- Edition names, figures and prices are placeholders, labelled illustrative on the page. Edit them in the `EDITIONS` list at the top of `main.js`.
- The test drive form checks its fields but sends nothing yet. To receive requests, point it at a form service such as Formspree, or add a Vercel function.
- The car artwork is 1340 px wide, which limits how large the close-ups can be shown sharply. Higher-resolution renders would let the hero and details go bigger.
