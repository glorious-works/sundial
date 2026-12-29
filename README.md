# Sundial

A time zone board for [Glorious Works](https://glorious.works), at [glorious.works/sundial](https://glorious.works/sundial/). Every row keeps its own date, and every strip is coloured by the real sun over that city.

![Sundial showing London, New York and Tokyo time strips coloured by real sunlight](docs/preview.webp)

- Each row shows its local time, weekday and date, its gap from home, and whether it is light there and working hours.
- Drag a strip, scroll sideways, click a moment or use the arrow keys to move time; every row moves together.
- Gaps that change within four weeks are announced, and 23- and 25-hour days are drawn at their true length.
- The board lives in the page's link and in your browser. There is no account and nothing is stored on a server.

Its page in Try, [glorious.works/try/sundial](https://glorious.works/try/sundial/), says what it does, what it keeps and where it goes wrong. The spec is [docs/spec.md](docs/spec.md).

## Run it

```bash
npm ci
npm run dev   # then open http://localhost:3000/sundial/
```

Checks: `./node_modules/.bin/tsc --noEmit`, `npm run lint`, `npm test`, then `npm run build && npm run test:e2e` (Playwright against the static export; first run `npx playwright install chromium`). `npm run build` writes the export to `out/`, which is served as plain files under `/sundial/`.

Made with AI: [colophon](https://glorious.works/colophon/). Licensed under the [MIT licence](LICENSE).
