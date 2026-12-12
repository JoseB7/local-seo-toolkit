# Local SEO Toolkit

Small, free tools for the repetitive parts of local SEO. No sign-up, no install, no tracking. Everything runs in your browser.

**Use the tools:** see the GitHub Pages link in the repo sidebar.

![Local SEO Toolkit](docs/screenshot-home.png)

---

## Tools

### Schema Generator
Generates LocalBusiness JSON-LD structured data: business type, address, coordinates, hours, service area and profile links. Supports service-area businesses (hides the street address) and groups days with matching hours. Empty fields are left out, and there's a one-click link to Google's Rich Results Test.

![Schema Generator](docs/screenshot-schema.png)

### Review Link + QR
Turns a Google Place ID (or an existing review link) into a direct "write a review" link, then makes a QR code. Downloads as PNG or SVG for print, plus a ready-to-print review card sized for a business card.

![Review Link + QR](docs/screenshot-review-qr.png)

### UTM Builder
Builds tracking links for several local channels at once: Google Business Profile, social, email, flyers, vehicle wraps, sponsored articles, text messages, plus a custom channel. Everything is lowercase and hyphenated so reports stay clean. Existing UTM and click IDs on the URL are stripped first. Export to CSV.

![UTM Builder](docs/screenshot-utm.png)

### Keyword Matrix
Combines services and locations into a full local keyword list, with modifiers like "emergency" and "near me", an optional state suffix, and the page each keyword should target. Pick a URL structure and export the map to CSV as a starting point for a content roadmap.

![Keyword Matrix](docs/screenshot-keywords.png)

---

## How it's built

- Plain HTML, CSS and JavaScript. No framework, no build step.
- Each tool is a single page that works offline once loaded.
- Nothing is sent to a server or stored. Your inputs stay on your device.
- Hosted free on GitHub Pages.
- QR codes use [qrcode-generator](https://github.com/kazuhikoarase/qrcode-generator) by Kazuhiko Arase (MIT), included in the repo.

```
local-seo-toolkit/
├── index.html            Home page
├── assets/               Shared styles and helpers
├── schema-generator/
├── review-link-qr/
├── utm-builder/
└── keyword-matrix/
```

## Use it locally

Download the repo and open `index.html` in a browser.

## License

MIT. Free to use, including for client work.

"QR Code" is a registered trademark of DENSO WAVE INCORPORATED.
