# Planet Pulse — Blog for X (@PlanetPulse247)

A minimal, editorial blog built to catch readers arriving from **@PlanetPulse247** posts on X and bring them smoothly back to the X profile. Zero build step, zero dependencies.

## Quick setup

1. Open `config.js` to add new dispatches to `ARTICLES` (newest at index `0` with `featured: true`).
2. Drop your profile photo into `assets/avatar.jpg` and set `author.avatarUrl: "./assets/avatar.jpg"` in `config.js`.
3. Replace each essay's `xPost.url` with the direct URL of that post on X so readers can view replies and follow `@PlanetPulse247`.

## Run locally

Because `app.js` uses ES modules, serve the folder with any static server:

```bash
npx serve .
# or
python -m http.server 8080
```

## Deploy

Upload the folder directly to Netlify Drop, Cloudflare Pages, Vercel, or GitHub Pages. No build command needed.
