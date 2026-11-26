# dsh-almanac

> **Status:** `0.0.1` (M0 Dual-Face Skeleton — part of **[The Ivory Tower](https://github.com/janpauldahlke/the-ivory-tower)** Studio suite for [DeepSeek Harness](https://github.com/deepseek-ai/deepseek-harness))

Zero-PII curriculum unit spine and holiday-aware timetable planner for DeepSeek Harness, linked to dsh-galley packets.

## Bounded Context (*Fachlichkeit*)

Maps multi-lesson unit spines (Reihe.json) onto recurring weekday timetables around ICS / public school-holiday calendars, shifts downstream slots cleanly on cancellations, and exports syllabus/schedule sheets into dsh-galley with zero student PII.

- **English-first, domain-neutral core:** All tool schemas, error codes, and UI chrome stay domain-neutral and provider-agnostic (`llama.cpp` local *and* OpenRouter / cloud).
- **Dual-face packaging:** Built with [`dsh-build-tools`](https://github.com/janpauldahlke/dsh-build-tools) (`lib/index.js` ESM host + `lib/client.js` CJS `__ModuleLoader__` client + `lib/core.mjs` hermetic core for `node --test`).

## Development

```sh
npm install
npm run build   # node build.mjs && tsc --noEmit
npm test        # node build.mjs && node --test "test/**/*.test.mjs"
```

## License

MIT — see [`LICENSE`](./LICENSE).
