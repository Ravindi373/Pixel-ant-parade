# Pixel Ant Parade

A colorful ant-and-pixel-art puzzle with 2000 levels, built with plain HTML, CSS and JavaScript (no build step).

## Play now
**https://ravindi373.github.io/Pixel-ant-parade/**

Open the link on your phone, tablet or computer. No download from a store is needed.

## Add the game to your home screen

### Android (Chrome)
1. Open https://ravindi373.github.io/Pixel-ant-parade/ in **Chrome**.
2. Tap the **Install app** button shown in the game. If you do not see it, tap the **three dots** menu in the top right, then choose **Install app** (or **Add to Home screen**).
3. Tap **Install**.

The Pixel Ant Parade icon appears on your home screen. It opens full screen and works offline after the first load.

### iPhone and iPad (Safari)
1. Open https://ravindi373.github.io/Pixel-ant-parade/ in **Safari**.
2. Tap the **Share** button (the square with an arrow pointing up).
3. Scroll down and tap **Add to Home Screen**.
4. Tap **Add**.

The Pixel Ant Parade icon appears on your home screen. It opens full screen and works offline after the first load.

Tip: open the game from the home screen icon after installing, because progress is saved separately for the browser and the installed app.

## How the ants work
When you tap a box, all of its ants go out. Each ant takes any free block of the box color from the outside edge of the picture. A block is free only when a clear line reaches it from outside the picture. If the blocks of that color are covered by other colors, the ants still come out, walk up to the picture and wait at the blocker. As soon as another box clears a line, they go in. The waiting box keeps its slot, and the other boxes keep working. Every level is test-played before it starts, so it can always be finished.

## How to play
Tap a box to send its ants to the picture. Ants carry away blocks of their own color, but only blocks on the outside edge. Only a few boxes can work at once, so choose the tap order carefully. Clear the whole picture to win. If the ants get stuck, tap **Retry**.

## Features
- Loading screen with logo and name
- 2000 generated levels (13 patterns, 6 shapes, 4 to 8 colors per level)
- Modern look: glossy 3D tiles, shaded blocks, ant sprites that walk and carry blocks, gradient background and a level ribbon with Easy/Hard tag
- Creative pixel-art pictures (fox, cat, panda, owl, heart, flower, butterfly, mushroom, rocket, ice cream, penguin, robot, house, tree, fish, star, car, sun, rainbow) in many color schemes, up to 40x40 blocks
- Levels 1-2 are small and simple. From level 3 every level is a big, hard picture: 3 slots, hidden boxes, and boxes holding up to 80 ants
- Themed road map: 8 worlds (Sunny Meadow, Mushroom Grove, Sugar Dunes, Frosty Peaks, Crystal Caves, Sunset Canyon, Ocean Shore, Starry Night) of 20 levels each, with scenery, ribbons, a winding path, crowns on every 10th level and 1 to 3 stars per level (3 stars = no retries)
- Road map after loading: levels unlock one at a time (done = green, current = yellow, locked = gray). **Next level** and **Road map** buttons appear only after you complete a level, and a fail gives **Retry** and **Road map**
- Congratulations screen with **Next level**, fail screen with **Retry**, and a finish screen after level 2000
- Progress saved in the browser
- Installable PWA: works offline, has an install button, and runs full screen from the home screen

## Project structure
```
index.html          page and loading screen
css/style.css       styles
js/levels.js        level generator (seeded, same levels every time)
js/game.js          game logic, drawing, overlays
js/pwa.js           service worker registration and install button
sw.js               service worker (offline cache)
manifest.webmanifest  app name, colors and icons
assets/logo.svg     logo
.github/workflows/  GitHub Pages deploy
```

## Run locally
Open `index.html` in a browser, or run `python3 -m http.server` and visit http://localhost:8000.

## Push to GitHub
```
git init
git add .
git commit -m "Pixel Ant Parade"
git branch -M main
git remote add origin https://github.com/YOUR-USER/pixel-ant-parade.git
git push -u origin main
```
Then in the repo go to **Settings > Pages** and set the source to **GitHub Actions**. Your game goes live at `https://YOUR-USER.github.io/pixel-ant-parade/`.

## Version number
The version shows at the bottom of the game (for example **Version 1.0**). It updates by itself: every commit you push adds 0.5, so it goes 1.0, 1.5, 2.0, 2.5, 3.0 and so on. The GitHub Actions workflow works it out during deploy and also refreshes the offline cache, so you never edit the version or `sw.js` by hand. `js/version.js` only holds a placeholder for local testing.

## Tuning difficulty
Edit the level settings at the end of `build()` in `js/levels.js` (`s` slots, `c` box columns, `m` max ants per box, `h` hidden boxes, `pf` how long boxes keep one color). To add a new picture, add a drawing function to the `ART` list in the same file.

## PWA notes
- PWAs need HTTPS (GitHub Pages provides it) or `localhost`. Opening `index.html` from a file will not install.
- The cache version is updated automatically on every deploy, so players receive each update.
- Check it: open Chrome DevTools > Application > Manifest and Service Workers, or run a Lighthouse audit.
- Android Chrome shows the **Install app** button. On iPhone use Share > Add to Home Screen.

## Google Play
Because this is now a PWA, you can publish it to Google Play as a Trusted Web Activity using [Bubblewrap](https://github.com/GoogleChromeLabs/bubblewrap) or [PWABuilder](https://www.pwabuilder.com), pointing it at your GitHub Pages URL. Capacitor or a Unity port are alternatives.
