# World Asset Map

An interactive world map of 268 countries and territories, each with a picture of its most important asset drawn inside its borders: oil in Iraq, chips in Taiwan, cocoa in Côte d'Ivoire, king penguins in South Georgia.

![The world map](docs/world.png)

| Iraq and its neighbors | On a phone |
|---|---|
| ![Middle East](docs/middle-east.png) | <img src="docs/phone.png" width="260" alt="Phone view"> |

## What it does

- Pan, zoom, pinch, or use the arrow, plus and minus keys.
- Search by country or by asset ("copper", "tuna", "dam").
- Filter by eight kinds of asset.
- Click a place to see its picture, the reason it was chosen and any note on its status.
- Works offline once installed, in light and dark mode.

## Web app

Plain HTML, CSS and JavaScript in `web/`, with no build step or outside services.

```sh
cd web && python3 -m http.server 8000   # then open http://localhost:8000
```

Opening `index.html` by double-click will not work, because browsers block the border files on `file://` pages.

**Publish on GitHub Pages:** push to `main`, then choose *Settings → Pages → Source: GitHub Actions*. The included workflow publishes `web/`. If the first run failed because Pages was off, run it again from the *Actions* tab. Visitors can then install the site as an app from their browser.

## Android app

`android/` is a small Java app (Android 7.0 and later) that shows the same `web/` files from inside the APK. It asks for no permissions and never goes online.

- **Android Studio:** open the `android` folder and press Run.
- **Command line:** `cd android && ./gradlew assembleDebug` (JDK 17 and the Android SDK are needed).
- **GitHub:** the *Android app* workflow builds a debug APK on each push. Download it from the run's *Artifacts*.

For a public release, sign with your own key (*Build → Generate Signed App Bundle or APK*) and keep that key out of the repository.

## Change the content

| To change | Edit |
|---|---|
| A country's asset, text or picture | its line in `web/assets.js` |
| A drawing | its function in `web/icons.js` (64 × 64 grid) |
| Colors and layout | `web/style.css`; map colors by kind are at the top of `web/app.js` |
| Borders | `tools/`: run `npm install`, `./get-data.sh`, then `npm run borders` |

After any change in `web/`, raise `VERSION` in `web/sw.js` so installed copies update.

## About the choices and the borders

"Most important" is a judgment, not a statistic: the resource, industry, place or living thing that each economy or identity leans on most. Main exports were checked against the CIA World Factbook. Corrections are welcome as issues.

Borders are Natural Earth 1:10m data, a generalized scale: accurate for a world atlas, not for surveying or legal use. The projection is Equal Earth, which keeps areas in true proportion. The map shows who runs what on the ground, with four exceptions that follow the United Nations position and are striped: Crimea, the Golan Heights, East Jerusalem and Western Sahara. Dashed lines mark disputed boundaries. The map takes no side in any claim.

## Credits

- Code and drawings: MIT license, see `LICENSE`.
- Borders: [Natural Earth](https://www.naturalearthdata.com), public domain.
- Typeface: Overpass, SIL Open Font License, see `web/fonts/OFL.txt`.
