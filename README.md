# mxglide.com

The marketing site for MXGlide, the email migration tool. Static HTML, served
by GitHub Pages from the root of the `main` branch. No build step: edit a
file, commit, push, and the live site updates within a minute or so.

```
index.html        home page
resellers.html    reseller guide: WHMCS setup and API reference
security.html     what is stored and how it is protected
404.html          not-found page
assets/
  css/mxglide.css   the terminal theme, shared with the app
  css/site.css      layout for these pages
  js/site.js        nav, hero terminal animation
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
- `assets/css/mxglide.css` is shared with the app at app.mxglide.com. Change
  it in both places so the two stay visually identical.
- "Log in" links go to `https://app.mxglide.com/login`.

## DNS for GitHub Pages

Apex `mxglide.com`: `A` records to `185.199.108.153`, `185.199.109.153`,
`185.199.110.153`, `185.199.111.153` (and optionally the matching `AAAA`
records). `www`: `CNAME` to `thexyz.github.io`. On Cloudflare, set these to
"DNS only" at least until GitHub has issued the certificate, then turn on
**Enforce HTTPS** in the repository's Pages settings.
