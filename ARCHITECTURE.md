# Architecture Overview — UST Employee Portal

## High-level separation

- `db/` — CDS data model (HANA-compatible). All domain models live here (Employee, Department).
- `srv/` — Service layer (OData exposure, handlers, middleware). This contains validation logic and the chatbot HTTP endpoint.
- `app/` — React frontend embedded in the project; it consumes the CAP OData endpoints directly.

## Data model

- Employee defined in `db/schema.cds` and marked with `managed` to include auditing fields.
- `employeeId` is a business-unique attribute (@assert.unique in CDS) and enforced in service handlers.
- Employee drafts are enabled in the `srv/service.cds` projection for `Employees` to allow save-in-progress UX.

## Service & backend

- OData V4 is exposed via CAP's `EmployeeService` at `/odata/EmployeeService`.
- Draft support is enabled via `@(draft)` on the entity projection to let CAP handle draft lifecycle.
- `srv/service.js` contains validations (unique employeeId, email format, default status) and an OData action `respond`.
- `srv/chat.js` provides an express POST endpoint `/chat/respond` for the chatbot; it is intentionally keyword-based for now.

## Chatbot design notes

- UI: floating circular button opens an overlay chat window; simple, enterprise-style, low visual clutter.
- Backend: `/chat/respond` returns quick keyword responses and a graceful fallback. This endpoint is an easy integration point for future LLM / RAG implementations.

## Production & HANA

- For production, replace SQLite configuration with HANA in `.cdsrc.json` or environment specific `requires` configuration.
- Ensure to review CDS annotations and adjust persistence options if using HANA.

## Extensibility

- Add RBAC via CAP's authentication hooks or integrate with SAP IAS/IDA as needed.
- Replace `srv/chat.js` responder with an LLM proxy (e.g., fetch to an internal LLM service) and add request tracing / rate limiting.
- Expand UI to use CAP's draft entity OData semantics for a better offline/save-in-progress experience.
