# mxglide.com

The marketing site for MXGlide, the email migration tool. Static HTML, served
by GitHub Pages from the root of the `main` branch. No build step: edit a
file, commit, push, and the live site updates within a minute or so.

```
index.html        home page
resellers.html    reseller guide: WHMCS setup and API reference
security.html     what is stored and how it is protected
privacy.html      privacy policy
terms.html        terms of service
404.html          not-found page
help/             help centre: index.html plus one page per guide
assets/
  css/mxglide.css   the terminal theme, shared with the app
  css/site.css      layout for these pages
  js/site.js        nav, hero terminal animation, copy buttons on code blocks
  js/theme.js       dark / light switch, shared with the app
  vendor/           Bootstrap 5.3 and Bootstrap Icons, self-hosted
  fonts/            JetBrains Mono
  img/              logo, favicon, social image
downloads/
  mxglide-whmcs.zip the WHMCS module linked from the reseller guide
CNAME             custom domain for GitHub Pages
```

## Preview locally

```
python -m http.server 4173
```

then open <http://localhost:4173>.

## Rules of the house

- **No inline script or `style=""`.** Every page carries a
  Content-Security-Policy that only allows files from this site. Put styles
  in a stylesheet and behaviour in `site.js`.
- **No third-party requests.** Fonts, CSS and icons are all self-hosted;
  nothing loads from a CDN and there is no tracking.
- `assets/css/mxglide.css` and `assets/js/theme.js` are shared with the app at
  app.mxglide.com. Change them in both places so the two stay identical.
- **Two themes.** Light blue is the default; the sun/moon button switches to
  the dark theme and remembers it in the browser. Colours that differ
  between themes are `--mx-*` variables at the top of `mxglide.css`: use those
  instead of hard-coded colours, and give logos and icons that exist per theme
  the classes `on-dark` / `on-light`.
- The privacy policy and terms describe what the app actually does. If the
  app's data handling changes, update them and their "Last updated" date.
- "Log in" links go to `https://app.mxglide.com/login`.

## DNS for GitHub Pages

Apex `mxglide.com`: `A` records to `185.199.108.153`, `185.199.109.153`,
`185.199.110.153`, `185.199.111.153` (and optionally the matching `AAAA`
records). `www`: `CNAME` to `thexyz.github.io`. On Cloudflare, set these to
"DNS only" at least until GitHub has issued the certificate, then turn on
**Enforce HTTPS** in the repository's Pages settings.

## Help guides

The pages in `help/` are plain HTML like the rest of the site. They use
root-relative addresses (`/assets/...`, `/help/...`) because they sit one
folder down. To add a guide: copy an existing one, change the `<title>`,
description, canonical address, heading and body, then add a card for it in
`help/index.html` and a line in `sitemap.xml`.

The guides describe what the app does and what its screens are called. When a
button label, an error message or a provider's setup changes in the app,
change the matching guide. The app links to these pages by address (provider
setup guides from the new-migration form, `/help/` from its footer), so keep
the file names and the `id` of each section stable.

Building blocks, all in `assets/css/site.css`: `ol.guide-steps` (numbered
steps), `.callout` / `.callout-warn` / `.callout-ok`, `span.ui` (a button or
field name as shown on screen), `dl.terms`, `.err-msg`, and `.term.code-block`
with a `data-copy` button for commands.
