# Pixel Ant Parade

A colorful ant-and-pixel-art puzzle with 2000 levels, built with plain HTML, CSS and JavaScript (no build step).

## How to play
Tap a box to send its ants to the picture. Ants carry away blocks of their own color, but only blocks on the outside edge. Only a few boxes can work at once, so choose the tap order carefully. Clear the whole picture to win. If the ants get stuck, tap **Retry**.

## Features
- Loading screen with logo and name
- 2000 generated levels (13 patterns, 6 shapes, 4 to 8 colors per level)
- Levels 1-2 are simple warm-ups. From level 3 every level is hard: 2 slots, hidden boxes, 6-8 colors and pictures up to 13x13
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

## Tuning difficulty
Edit the level object in `js/levels.js` (`s` slots, `c` box columns, `m` max ants per box, `h` hidden boxes, `pf` color mixing).

## PWA notes
- PWAs need HTTPS (GitHub Pages provides it) or `localhost`. Opening `index.html` from a file will not install.
- After changing any file, bump `VERSION` in `sw.js` so players receive the update.
- Check it: open Chrome DevTools > Application > Manifest and Service Workers, or run a Lighthouse audit.
- Android Chrome shows the **Install app** button. On iPhone use Share > Add to Home Screen.

## Google Play
Because this is now a PWA, you can publish it to Google Play as a Trusted Web Activity using [Bubblewrap](https://github.com/GoogleChromeLabs/bubblewrap) or [PWABuilder](https://www.pwabuilder.com), pointing it at your GitHub Pages URL. Capacitor or a Unity port are alternatives.
