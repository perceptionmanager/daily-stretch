# Daily Stretch

Three short stretching routines (morning, desk, night) as an installable web app. Styled with the [perceptionmanager design system](https://github.com/perceptionmanager/design-system), pinned to `v0.10.0`.

Plain static files: no build step, no dependencies.

```
index.html             the whole app (routines, timer, player)
manifest.webmanifest   install name, icons, colours
sw.js                  offline cache
img/                   pose pictures
icons/                 app icons
vercel.json            no-cache header for sw.js
```

## Deploy

1. Push this folder to a new GitHub repo.
2. In Vercel: **Add New → Project**, import the repo, keep the defaults (Framework: Other, no build command), **Deploy**.
3. Optional: in the project's **Settings → Domains**, add `stretch.perceptionmanager.com` and the CNAME record Vercel shows you.

## Install on Android

Open the site in Chrome → **⋮ → Install app** (or **Add to Home screen**). It opens full screen, works offline, keeps the screen awake during a routine and vibrates at side switches.

## Change something

- **Routines and hold times:** the `R` object near the top of the script in `index.html`. Each move is `[name, seconds, bothSides (0/1), cue]`.
- **Pictures:** put a square JPG in `img/` named after the move (`Happy Baby` → `happy-baby.jpg`), add the name to `PICS` in `index.html` and to the list in `sw.js`.
- **After any change:** bump `VERSION` in `sw.js` (`v1` → `v2`) so installed copies update. The update lands the second time you open the app.
- **Design system update:** change `@v0.10.0` in both `index.html` and `sw.js` to the new tag.
