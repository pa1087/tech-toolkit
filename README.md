# Tech Toolkit

**Learn. Build. Automate. Share.**

Tech Toolkit is an independent, browser-first collection of utilities, developer references and practical workflows.

## Current release

- **566 tools across 13 categories.**
- All 566 catalog entries have an implemented browser workflow and are marked **Ready to use**.
- Text, data, developer and calculation tools run in the browser. Image, media, file and PDF tools provide dedicated local-processing interfaces.
- No account or application backend is required.
- Third-party browser libraries are loaded from CDNs for selected workflows (PDF processing, QR codes and barcodes), so those tools require an internet connection.
- Files are processed locally by the browser workflows; review each tool's stated limitations before relying on diagnostic results.
- JWT decoding displays claims but does not verify token signatures.

### Important workflow limitations

- PDF compression rasterizes pages and does not preserve selectable text, links, forms or vector quality.
- PDF/A and linearization checks are preliminary indicators, not formal certification.
- PDF signature inspection detects signature markers but does not cryptographically validate signatures.
- The PDF redaction guide explains secure redaction; it does not perform secure redaction.
- The PNG-to-SVG guide creates an SVG wrapper around the raster image; it does not trace raster artwork into vector paths.
- Image encoding formats such as AVIF depend on browser support.

## Run locally

Open index.html in a browser or run:

```bash
python3 -m http.server 8000
```

## Browser tests

Install dependencies and run the Playwright suite:

```bash
npm install
npx playwright install --with-deps chromium
npx playwright test
```

The suite checks the 566-entry catalog, opens every tool interface, and exercises representative PDF, image, file, media, developer, data and utility workflows.

## Deploy

GitHub Actions deploys the static site to GitHub Pages on pushes to main. Enable Pages in repository Settings → Pages → Build and deployment → GitHub Actions if it is not already enabled.

## Contributing

Open an issue or pull request with a focused tool proposal. Changes should include input validation, mobile/keyboard support, privacy notes, documented limitations and browser tests.

## Independence

Inspired by the breadth of browser utility collections, but independently implemented. Tech Toolkit does not copy Jellykit's source code, branding, proprietary assets or descriptions.

## License

MIT.
