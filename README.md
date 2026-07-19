# Asset Monitoring System

A backend + frontend prototype for monitoring industrial assets (pumps, motors, conveyors) and their live sensor readings (temperature, pressure).

## Prerequisites

| Tool | Version
|---|---|
| Java | 21 
| Maven | 3.9+ 
| Node.js | 24.18.0 
| npm | 11.16.0 

No external database is required — this project uses H2 in-memory, which requires no separate installation or setup.

## Project Structure
├── backend/          # Spring Boot REST API

└── frontend/          # React + TypeScript + Vite SPA

## Run Instructions

### Backend

```bash
cd backend
mvnw spring-boot:run
```

The API will start on `http://localhost:8080`.

On startup, the backend automatically:
- Creates the database schema (`schema.sql`)
- Seeds 3 sample assets (`data.sql`)
- Begins generating a new random sensor reading for every asset every 5 seconds (via a scheduled job)

You can inspect the live database at any time via the H2 console:
- URL: `http://localhost:8080/h2-console`
- JDBC URL: `jdbc:h2:mem:assetdb`
- Username: `sa`
- Password: *(leave blank)*

### Frontend

```bash
cd frontend
npm install
npm run dev
```

The app will start on `http://localhost:5173`.

Ensure the backend is already running before loading the frontend, or API calls will fail.

## API Endpoints

| Method | Path | Description |
|---|---|---|
| `GET` | `/api/assets` | Retrieve all assets |
| `GET` | `/api/assets/{id}` | Retrieve a specific asset by ID |
| `POST` | `/api/assets` | Create a new asset |
| `GET` | `/api/assets/{assetId}/readings/latest` | Retrieve the latest sensor reading for an asset |

## Assumptions & Design Choices

### Architecture: MVC pattern (backend)

The backend follows a standard MVC (Model-View-Controller) layering — with "View" effectively replaced by JSON responses, since this is a REST API rather than a server-rendered app:

- **Model** — `Asset` and `SensorReading` entity classes, representing the shape of persisted data.
- **Repository** — Spring Data JPA interfaces (`AssetRepository`, `SensorReadingRepository`) handling all database access.
- **Service** — business logic layer (`AssetService`, `SensorReadingService`) orchestrating repository calls.
- **Controller** — `@RestController` classes exposing HTTP endpoints, delegating to services.

This keeps each layer responsible for exactly one concern: controllers know about HTTP, services know about business rules, repositories know about persistence, and models know only about their own shape — no layer reaches past the one directly below it.

### One-to-many relationship: Asset → SensorReading (logical, not object-mapped)

One `Asset` can have many `SensorReading` rows — but this relationship is expressed at the **database and API level**, not as a JPA object relationship:

- `SensorReading.assetId` is a plain `Long` column, not a `@ManyToOne Asset` field. There is no object graph navigation from a reading back to its asset in Java — retrieving the associated `Asset`, if ever needed, requires a separate call.
- The one-to-many cardinality is enforced where it actually matters: a `FOREIGN KEY` constraint on `sensor_readings.asset_id` referencing `assets.id`, defined explicitly in `schema.sql`. The database itself rejects any reading that references a nonexistent asset — Hibernate/JPA has no awareness of this constraint at all.
- The API surface reflects the same relationship through URL structure: endpoints are nested under the owning asset (e.g. `GET /api/assets/{assetId}/readings/latest`), rather than sensor readings being exposed as a flat, independent resource. This communicates "a reading belongs to exactly one asset, and an asset can have many readings" through the API's shape, even without a corresponding object-level mapping in code.

This was a deliberate simplification over a full JPA relationship: it keeps `SensorReading` decoupled and easy to reason about in isolation, at the cost of requiring a manual lookup any time the full `Asset` object is needed alongside a reading.

### Frontend project structure

The frontend is organized into layers that mirror the backend's own separation of concerns, applied to a UI:

src/

├── api/          # Shared HTTP client config (base URL, headers)

├── types/         # TypeScript interfaces mirroring backend models (Asset, SensorReading)

├── services/      # Functions that call backend endpoints

├── pages/         # Top-level views (Asset List, Asset Details) — assemble data + UI

├── components/    # Small, reusable UI pieces (e.g. StatusBadge)

├── App.tsx        # Routing configuration

└── main.tsx        # Entry point
