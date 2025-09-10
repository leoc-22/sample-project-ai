# Sample Mid‑Size Node.js + TypeScript API

A realistic, mid‑size Node.js service written in TypeScript. It exposes an Express HTTP API, implements basic user and order flows with in‑memory storage, adds authentication with JWT, wraps outbound HTTP calls, and includes a healthy set of unit tests.

## Overview

- Express API with security and observability middleware (`helmet`, `cors`, `compression`, `morgan`).
- Strongly‑typed environment config via `zod` + `dotenv`.
- User service: registration (bcrypt password hashing), listing, and JWT authentication.
- Order service: compute subtotal, discount, tax, and total using `currency.js` and `lodash`.
- HTTP utility: `axios` client with base URL, timeout, and `X-Request-Id` header using `uuid`.
- Utility modules for math, strings, and dates (`mathjs`, `lodash`, `slugify`, `dayjs`, `date-fns`).
- Structured logging with `winston`.
- Unit tests with Jest (`ts-jest`), HTTP mocking via `nock`, and route tests via `supertest`.

## API Endpoints

- `GET /health` – Returns `{ status: 'ok', env }`.
- `GET /users` – Lists registered users (no password hashes).
- `POST /users` – Register a new user.
  - Body: `{ email: string, name: string, password: string }`
  - 201 → `{ id, email, name, createdAt }`
- `POST /auth/login` – Authenticate a user and receive a JWT.
  - Body: `{ email: string, password: string }`
  - 200 → `{ token }` (HS256, 1h expiry)
- `POST /orders` – Create an order for a user.
  - Body: `{ userId: uuid, items: [{ sku, name, qty, price }], taxRate?: number, discount?: number }`
  - 201 → `{ id, userId, items, subtotal, tax, total, createdAt }`
- `GET /users/:userId/orders` – List orders for a given user.
- `GET /external/ping` – Example outbound call using the configured external API base URL.

> Note: This project uses in‑memory Maps for users and orders. Data is not persisted across restarts and is intended for demonstration and testing only.

## Project Structure

- `src/index.ts` – Server entrypoint (starts Express on `PORT`).
- `src/app.ts` – App factory registering routes and middleware.
- `src/config/env.ts` – Typed environment configuration.
- `src/logger.ts` – Winston logger configuration.
- `src/services/userService.ts` – Register/list users and issue JWTs.
- `src/services/orderService.ts` – Calculate and manage orders.
- `src/utils/http.ts` – Axios instance + `getJson()` helper with `X-Request-Id`.
- `src/utils/math.ts` – Sum/mean/median/stdDev/movingAverage/distance.
- `src/utils/string.ts` – Title case, slugify, truncate, email check.
- `src/utils/date.ts` – Formatting and date helpers.
- `tests/*.test.ts` – Jest unit tests for modules and routes.

## Tech Stack (selected)

- Runtime: Node.js 18+, TypeScript 5
- Web: `express`, `helmet`, `cors`, `compression`, `morgan`
- Auth & crypto: `bcryptjs`, `jsonwebtoken`, `uuid`
- Validation: `zod`
- HTTP client: `axios`
- Utilities: `lodash`, `currency.js`, `mathjs`, `slugify`, `dayjs`, `date-fns`
- Logging: `winston`
- Testing: `jest`, `ts-jest`, `supertest`, `nock`

## Getting Started

1. Install Node.js 18+.
2. Install dependencies: `npm install`
3. Run tests: `npm test`
4. Start dev server: `npm run dev`

The server listens on `PORT` (default `3000`).

## Scripts

- `npm run build` – Compile TypeScript to `dist`.
- `npm run dev` – Start in dev mode via `ts-node-dev`.
- `npm test` – Run Jest test suite.
- `npm run lint` – ESLint checks.
- `npm run format` – Prettier formatting.

## Environment Variables

Defined and parsed in `src/config/env.ts` (with sane defaults):

- `NODE_ENV` – `development` | `test` | `production` (default: `development`)
- `PORT` – HTTP server port (default: `3000`)
- `JWT_SECRET` – Secret for JWT signing (default: `dev-secret-change-me`)
- `HTTP_TIMEOUT_MS` – Axios timeout in ms (default: `5000`)
- `EXTERNAL_API_URL` – Base URL for outbound HTTP (default: `https://api.example.com`)

## Testing

- Unit tests are in `tests/` and use Jest + `ts-jest`.
- HTTP client tests mock network calls using `nock`.
- Route tests use `supertest` against the Express app.
- In restricted environments that disallow opening sockets, you can skip the route tests with:
  - `NO_LISTEN=1 npm test`

## Notes

- This project intentionally includes a wide variety of dependencies to simulate a mid‑size codebase.
- Users and orders are stored in memory for simplicity; replace with a database for real use.

## API Examples (curl)

- Set a base URL variable (default port is 3000):
  - `BASE=http://localhost:3000`

- Health check
  - `curl -s $BASE/health`

- Register a user (copy the `id` from the response as `<USER_ID>`)
  - `curl -s -X POST "$BASE/users" -H 'Content-Type: application/json' -d '{"email":"user@example.com","name":"User","password":"password123"}'`

- Login (copy the `token` from the response as `<TOKEN>`)
  - `curl -s -X POST "$BASE/auth/login" -H 'Content-Type: application/json' -d '{"email":"user@example.com","password":"password123"}'`

- Create an order for the user
  - `curl -s -X POST "$BASE/orders" -H 'Content-Type: application/json' -H "Authorization: Bearer <TOKEN>" -d '{"userId":"<USER_ID>","items":[{"sku":"A","name":"Item A","qty":1,"price":200},{"sku":"B","name":"Item B","qty":2,"price":300}],"taxRate":0.07,"discount":0.1}'`

- List orders for the user
  - `curl -s "$BASE/users/<USER_ID>/orders" -H "Authorization: Bearer <TOKEN>"`

- External ping (demonstrates outbound HTTP client)
  - `curl -s "$BASE/external/ping"`

## Postman Collection

- Import `docs/postman/sample-mid-size-node-ts.postman_collection.json` into Postman.
- The collection defines variables:
  - `baseUrl` (default `http://localhost:3000`)
  - `authToken` and `userId` (set automatically by the Login and Register requests via tests).
- Run requests in this order to get a smooth flow:
  - Health → Register User → Login → Create Order → List User Orders → External Ping
