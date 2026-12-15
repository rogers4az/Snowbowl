# Snowbowl locator: setup on your iPhone

A web app that uses your iPhone's GPS to show where you are on the Arizona Snowbowl trails.
You add it to your Home Screen and it opens full screen like any other app.

## What it shows
- **The run you're on**, with its difficulty symbol, which section you're in (upper, middle or lower) and how far it is to the bottom
- **A "% down the run" bar.** On a lift it shows "% up" instead.
- **Elevation, speed, today's top speed and heading**
- **The closest lift and lodge**, with distance and direction (for example "640 ft NE")
- **The five closest runs**
- **A trail map you can pinch to zoom.** It draws your breadcrumb track and an accuracy circle around your dot.
- **Satellite imagery under the trails.** Tap **Sat** on the map to switch between the photo and the plain snow-colored map. On the photo, runs get a white edge so they stand out against the trees.
- **Save satellite for offline** downloads the photos for the whole resort (about 400 tiles, roughly 10–20 MB) so the photo map works with no signal
- **Copy my location**, which copies your run name, coordinates and an Apple Maps link so you can text them to friends
- **Works with no cell signal.** The trail map is built into the app and GPS doesn't need data.

## Files
| File | What it is |
|---|---|
| `index.html` | The whole app, with the trail data built in |
| `sw.js` | Saves the app on your phone so it opens offline |
| `manifest.json`, `icon.png` | Home Screen name and icon |

## Put it online (needed once)
iPhones only share GPS with pages served over **https://**, so the files have to be hosted.
**GitHub Pages** is free and works:

1. Create a free account at github.com, then create a new **public** repository, e.g. `snowbowl`.
2. Click **Add file → Upload files**, drag in all four files above, and click **Commit**.
3. Go to **Settings → Pages**. Under "Branch" choose `main` and `/ (root)`, then click **Save**.
4. After a minute your app is live at `https://YOUR-USERNAME.github.io/snowbowl/`.

Any other static host that serves https (Netlify, Cloudflare Pages and so on) works too.

## Install on the iPhone
1. Open the link in **Safari**.
2. Tap **Share → Add to Home Screen**.
3. Open it from the Home Screen and tap **Start GPS**, then **Allow** when asked.
   - If you tapped "Don't Allow": Settings → Privacy & Security → Location Services → Safari Websites → **While Using the App**.
4. Open it once while you still have signal, so the offline copy gets saved.
5. **At home on Wi-Fi**, tap **Save satellite for offline** and wait until it says all photos are saved.
   Without this step, the photos only show where you have cell signal. Trails and GPS still work either way.

**Tip:** Tap **Demo run** at home to watch it "ski" a random run with fake GPS.

## Good to know
- Keep the app open on screen while you ski. iPhone pauses GPS for web apps in the background.
- GPS is usually accurate to 10–30 ft in open terrain. In thick trees, or where runs merge, it may name the neighboring run. The pill in the top right shows the current accuracy.
- Trail lines come from OpenStreetMap (© OpenStreetMap contributors). Always follow posted signs and closures.
- Satellite imagery is from Esri World Imagery (Esri, Maxar, Earthstar Geographics). It's free for personal, non-commercial use with the credit shown on the map. The photos were not taken today, so snow cover will look different.
- **If you update the app later**, change `snowbowl-v2` in `sw.js` to a new number so phones pick up the new version.
- Your location stays on your phone. The app sends it nowhere.
