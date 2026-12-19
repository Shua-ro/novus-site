# NOVUS lineup site

The static landing page for the NOVUS banner's "Explore the lineup" button. It is plain HTML, CSS and JS with no build step.

```
index.html   page
styles.css   styles
main.js      edition picker, edition cards, inquiry form
assets/      cars in five colours (webp) and the logo
vercel.json  clean URLs and caching for /assets
```

## Run it locally

Open `index.html` in a browser, or serve the folder with any static server.

## Deploy on Vercel

Either:

- **Dashboard:** push this folder to a GitHub repo, then Vercel → Add New → Project → import the repo. Framework preset: **Other**. Leave Build Command and Output Directory empty.
- **CLI:** from this folder run `npx vercel` (first time, to set up the project) and then `npx vercel --prod`.

## Linking from the banner

The page reads `?edition=` from the URL, so the banner can open it on a specific car:

| Link | Opens on |
| --- | --- |
| `https://YOUR-SITE.vercel.app/` | Solar (gold) |
| `?edition=solar` | Solar (gold) |
| `?edition=ember` | Ember (orange) |
| `?edition=neon` | Neon (pink) |
| `?edition=pulse` | Pulse (blue) |
| `?edition=lunar` | Lunar (silver) |
| `#inquire` | the inquiry form |

In Animate (AS3), give the "Explore the lineup" button the instance name `btnExplore` and put this on the Actions layer of frame 1:

```actionscript
import flash.net.navigateToURL;
import flash.net.URLRequest;
import flash.events.MouseEvent;

btnExplore.buttonMode = true;
btnExplore.addEventListener(MouseEvent.CLICK, function (e:MouseEvent):void {
    navigateToURL(new URLRequest("https://YOUR-SITE.vercel.app/"), "_blank");
});
```

## Notes

- The edition names, specs and prices are placeholders and are marked as illustrative on the page. Edit them in the `EDITIONS` list at the top of `main.js`.
- The inquiry form checks its fields but does not send anything yet. To collect inquiries, point it at a form service such as Formspree, or add a Vercel serverless function.
