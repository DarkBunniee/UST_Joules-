UST Employee Portal - React frontend

Development

1. Install deps: `npm install`
2. Start dev server: `npm run start` (Vite). The dev server proxies `/odata` and `/chat` to CAP backend at `http://localhost:4004`

Production

1. Build: `npm run build` -> output in `app/build`
2. CAP will serve static files from `app/build` when present (srv/static.js added to mount build folder)

Notes

- The app uses simple axios calls to CAP OData endpoints. OData consumer logic is intentionally lean to keep the example focused and extensible.
