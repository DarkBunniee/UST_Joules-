# ust-employee-portal

UST Global Employee Portal (CAP, Node.js) - prototype structure for enterprise-ready app.

Key features

- SAP CAPM (Node.js) backend exposing OData V4
- SQLite for local development (HANA-compatible CDS model)
- Draft-enabled Employee entity
- React frontend embedded in `app/` (static content served by CAP)
- Joule-like chatbot UI with keyword backend at `/chat/respond`

Getting started (local):

1. Install server deps: `npm install`
2. Install frontend deps: `cd app && npm install`
3. Run CAP backend in dev: `npm run dev` (uses `cds watch`) - service accessible at `http://localhost:4004/odata/EmployeeService`
4. During frontend dev: `cd app && npm run start` (Vite). The dev server proxies `/odata` and `/chat` to CAP.
5. Build for production: `npm run build` (CDS build + React build)

Notes & Next steps:

- The `srv/chat.js` endpoint is intentionally simple to make LLM integration straightforward later.
- For production, switch to SAP HANA and review persistence flags in `package.json`/`.cdsrc.json`.

HANA (optional)

- Install the HANA client package: `npm install --save @sap/hana-client` (already installed if using HANA)
- Copy `.env.example` to `.env` and set `HANA_HOST`, `HANA_PORT`, `HANA_USER`, `HANA_PASSWORD`, `HANA_DATABASE`.
- Start CAP with the HANA profile: `cds watch --profile hana` (this will use the `profiles.hana.requires.db` config in `.cdsrc.json`).

Notes:

- You need a reachable HANA instance (or HANA Express in Docker) and valid credentials to connect.
- If you prefer to run HANA in Docker locally, HANA Express images are available from SAP; they require significant local resources.

- The React build will be served statically by CAP from `app/build` when present.
