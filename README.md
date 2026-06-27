# Aura SR Website

A 4-page static site: `index.html` (home), `server.html` (the world/about),
`store.html` (ranks + coins), `rules.html`. No build step — open `index.html`
in a browser, or upload the whole folder to any web host.

## Where to edit things

| I want to change...                          | Edit this file            |
|-----------------------------------------------|----------------------------|
| Server IP, Discord link, stats on homepage    | `js/config.js`             |
| Nav menu links, footer content                | `js/layout.js`              |
| Ranks or coin packs in the store              | `js/store-data.js`          |
| Colors, fonts, spacing                        | `css/style.css` (top section, "TOKENS") |
| Page text/copy                                | the relevant `.html` file   |
| Logo                                          | replace `assets/aurasrlogo.png` (keep the same filename, or update every `<img src="assets/...">` reference) |

## Adding a new rank or coin pack

Open `js/store-data.js` and add an object to the `RANKS` or `COIN_PACKS`
array, e.g.:

```js
{ id: "mythic", name: "Mythic", price: 60, perks: ["Mythic prefix", "/feed command"] }
```

The store page re-renders automatically — no HTML editing required. Set
`featured: true` on exactly one rank to give it the highlighted "Most
popular" treatment.

## Adding a new page

1. Copy `server.html` as a starting point (it's the simplest page).
2. Add an entry to the `NAV_LINKS` array in `js/layout.js` so it shows up
   in the nav and footer on every page automatically.
3. Set `data-page="your-key"` on the new page's `<body>` tag, matching the
   `key` you used in `NAV_LINKS`, so the nav link highlights correctly.

## Notes

- Header and footer are injected by `js/layout.js` so you only maintain
  that markup in one place, not on every page.
- Fonts (Sora, Inter, JetBrains Mono) and icons (Font Awesome) load from
  CDNs — an internet connection is needed for them to render correctly.
- The checkout "modal" is a placeholder manual-payment flow via Discord
  tickets. Swap in a real payment processor (Tebex, BuiltByBit, etc.)
  whenever you're ready by replacing the `openCheckoutModal` logic in
  `js/main.js`.
