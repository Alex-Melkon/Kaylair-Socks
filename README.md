# Kaylair Socks website

Static site: open `index.html` in a browser. No build step.

## Before going live
1. **Product photos**: `assets/sock-pomegranate.*` and `assets/sock-mountains.*` are background-removed
   cutouts (PNG + smaller WebP). To swap a photo, replace both files with the same names.
2. **Email**: set `CONTACT_EMAIL` in `config.js`.
3. **Copy**: check the story and product text in `index.html` matches the real product (materials, sizing, etc.).

## Adding Shopify later
In Shopify admin, go to **Sales channels → Buy Button**, create a button for the product, and paste the
embed code inside `<div id="shopify-buy-button">` in `index.html` (replacing the "coming soon" line).
For a full store later, the same design can be ported to a Shopify theme.

## Hosting
Any static host works (Netlify, Vercel, GitHub Pages, Cloudflare Pages): upload the folder as-is.

## Publishing changes
The live site (https://kaylair.com) is served by GitHub Pages from the `main` branch: commit and push, and it updates in a minute or so.
When a CSS or JS file changes, raise the `?v=1` number on its link in `index.html`,
otherwise browsers can keep showing the old version for up to 10 minutes.
