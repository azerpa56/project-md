# Metadata Project

Pages are not written as code: their structure and content are stored in a
PostgreSQL database using an **EAV** (entity–attribute–value) model, and the
frontend builds the page from the database every time it is requested.

```
metadaFront/        Next.js 16 frontend (renders pages)
MetadataBackend/scs Spring Boot 3.3 API (stores and builds pages)
```

## How a page is stored

| Table | Holds |
|---|---|
| `app` | One row per app: `title`, `domain` (unique, used in the URL) |
| `element` | Page structure: tag (`name`), `AppId`, `ParentId`, `section`, `position` |
| `attribute` | Attribute names (`class`, `src`, `innerText`, ...) |
| `tables` | Catalog of entity tables (`app`, `element`, `customer`) |
| `value` | EAV row: table + `EntityId` + attribute + `DataType` |
| `string` / `numbers` / `date` / `Boolean` | The actual data of each value, by type |

`value.EntityId` is polymorphic (it points to a row of the table named by
`idTables`), so it has no foreign key; the API checks it instead.

## Flow (see `Metadata-Project.drawio.png`)

1. The user opens `http://localhost:3000/form/<domain>`.
2. The frontend calls `GET /api/pages/<domain>`.
   - **App exists** → the backend reads its elements and EAV values, builds the
     page JSON and the frontend renders it. A new app shows a blank template.
   - **App does not exist** (404) → "¿Desea crear una nueva app?". *Yes* asks for
     the name and saves title + domain (`POST /api/apps`); *No* goes back to
     enter another domain.

To design a page, send its JSON with `PUT /api/pages/<domain>` (same format that
`GET` returns; see `metadaFront/src/app/components/json/page.json`).

## Running it

Requirements: Java 17+, Maven, Node 20+, PostgreSQL.

```bash
# Backend (http://localhost:8080)
cd MetadataBackend/scs
export DB_PASSWORD=...            # PowerShell: $env:DB_PASSWORD = "..."
mvn spring-boot:run
```

| Variable | Default |
|---|---|
| `DB_URL` | `jdbc:postgresql://localhost:5432/scs` |
| `DB_USERNAME` | `postgres` |
| `DB_PASSWORD` | *(required)* |
| `DDL_AUTO` | `create-drop` (the schema is **wiped** on every restart; use `update` to keep data) |

```bash
# Frontend (http://localhost:3000)
cd metadaFront
npm install
npm run dev
```

The frontend reads the backend URL from `API_URL` (server) /
`NEXT_PUBLIC_API_URL` (browser), default `http://localhost:8080`.

### Load the sample page

```bash
curl -X POST localhost:8080/api/apps -H "Content-Type: application/json" \
  -d '{"title":"Shop","domain":"shop","status":true}'
curl -X PUT localhost:8080/api/pages/shop -H "Content-Type: application/json" \
  --data @metadaFront/src/app/components/json/page.json
# then open http://localhost:3000/form/shop
```

## API

| Resource | Endpoints |
|---|---|
| Pages | `GET`, `PUT /api/pages/{domain}` |
| Apps | `/api/apps` — list, get, create, update, delete (deleting an app deletes its page) |
| Elements | `/api/elements` |
| Values | `/api/values` — `{tablesId, entityId, attributeId, dataType, value}` |
| Customers, attributes, tables | `/api/customers`, `/api/attributes`, `/api/tables` |

Errors: `404` not found, `400` invalid request, `409` constraint violation
(e.g. deleting a customer that still has apps, or a duplicate domain).

## Tests

```bash
cd MetadataBackend/scs && mvn test     # uses in-memory H2, no PostgreSQL needed
cd metadaFront && npm run lint && npm run build
```
