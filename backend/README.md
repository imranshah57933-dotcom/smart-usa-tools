# Smart USA Tools API

REST API backend for [Smart USA Tools](https://smartusatools.com) — free calculators, generators, and guides for everyday life in the USA.

## Tech Stack

- **Node.js** + **Express 5**
- **TypeScript**
- **Zod** — request validation
- **Helmet** — security headers
- **CORS** — configurable frontend origin
- **express-rate-limit** — rate limiting
- **Morgan** — HTTP logging
- **PDFKit** — invoice PDF generation
- **QRCode** — QR code generation
- **Nodemailer** — optional contact email (SMTP)

## Project Structure

```
backend/
  src/
    app.ts              # Express app setup
    server.ts           # Server entry point
    config/             # Environment & CORS
    middleware/         # Validation, rate limit, errors
    routes/             # API route definitions
    controllers/        # Request handlers
    services/           # Business logic
    schemas/            # Zod validation schemas
    data/               # Sample data & disclaimers
    utils/              # Helpers
```

## Setup

```bash
cd backend
cp .env.example .env
npm install
npm run dev
```

API runs at **http://localhost:8787**

## Environment Variables

| Variable | Default | Description |
|----------|---------|-------------|
| `PORT` | `8787` | Server port |
| `NODE_ENV` | `development` | Environment |
| `FRONTEND_ORIGIN` | `http://localhost:3000` | Allowed CORS origin (production) |
| `API_BASE_URL` | `http://localhost:8787` | Public API URL |
| `RATE_LIMIT_WINDOW_MS` | `900000` | Rate limit window (15 min) |
| `RATE_LIMIT_MAX` | `120` | Max requests per window |
| `ENABLE_EMAIL` | `false` | Enable SMTP for contact form |
| `CONTACT_TO_EMAIL` | — | Recipient for contact messages |
| `SMTP_*` | — | SMTP configuration |

## API Routes

Base path: `/api/v1`

### Health
| Method | Path | Description |
|--------|------|-------------|
| GET | `/health` | Service health check |

### Calculators
| Method | Path |
|--------|------|
| POST | `/calculators/tip` |
| POST | `/calculators/hourly-to-salary` |
| POST | `/calculators/loan-payment` |
| POST | `/calculators/car-payment` |
| POST | `/calculators/credit-card-payoff` |
| POST | `/calculators/rent-affordability` |
| POST | `/calculators/date` |
| POST | `/calculators/budget-planner` |
| POST | `/calculators/mortgage` |
| POST | `/calculators/sales-tax` |
| POST | `/calculators/paycheck` |
| POST | `/calculators/state-tax-comparison` |
| POST | `/calculators/inflation` |
| POST | `/calculators/overtime` |

### Generators
| Method | Path |
|--------|------|
| POST | `/generators/invoice` |
| POST | `/generators/invoice/pdf` |
| POST | `/generators/qr-code` |
| POST | `/generators/cover-letter` |
| POST | `/generators/motivational-letter` |

### Contact
| Method | Path |
|--------|------|
| POST | `/contact` |

### Content
| Method | Path |
|--------|------|
| GET | `/content/tools` |
| GET | `/content/tools/:slug` |
| GET | `/content/guides` |

## Example Requests

### Tip Calculator
```bash
curl -X POST http://localhost:8787/api/v1/calculators/tip \
  -H "Content-Type: application/json" \
  -d '{"billAmount": 80, "tipPercent": 20, "people": 2}'
```

### Health Check
```bash
curl http://localhost:8787/api/v1/health
```

## Response Format

**Success:**
```json
{
  "success": true,
  "data": {},
  "message": "Calculation completed successfully",
  "disclaimer": "..."
}
```

**Error:**
```json
{
  "success": false,
  "message": "Validation error",
  "errors": ["billAmount: Bill amount must be greater than 0"]
}
```

## Frontend Integration

In the frontend `.env.local`:

```env
NEXT_PUBLIC_API_URL=http://localhost:8787
```

The frontend calls APIs at `{NEXT_PUBLIC_API_URL}/api/v1/...`

Example:
```typescript
const res = await fetch(`${process.env.NEXT_PUBLIC_API_URL}/api/v1/calculators/tip`, {
  method: "POST",
  headers: { "Content-Type": "application/json" },
  body: JSON.stringify({ billAmount: 80, tipPercent: 20, people: 2 }),
});
const json = await res.json();
// json.data contains results
```

## Scripts

| Command | Description |
|---------|-------------|
| `npm run dev` | Start dev server with hot reload |
| `npm run build` | Compile TypeScript |
| `npm start` | Run production build |
| `npm test` | Run unit tests |

## Production Deployment

1. Set `NODE_ENV=production`
2. Set `FRONTEND_ORIGIN` to your production frontend URL
3. Build: `npm run build`
4. Start: `npm start`
5. Use a reverse proxy (nginx) with HTTPS
6. Set rate limits appropriate for your traffic

## Estimate vs Official Data

These endpoints use **sample/estimate data** and are clearly marked:
- Paycheck calculator (`isEstimate: true`)
- State tax comparison (`isEstimate: true`)
- Inflation calculator (`isEstimate: true`, sample CPI)
- Sales tax (demo state rates)

Replace services in `src/data/` and `src/services/calculators/` when connecting official tax/CPI APIs.

## Root Monorepo Scripts

From project root:

```bash
npm run dev:backend
npm run dev:frontend
npm run build:backend
npm run build:frontend
```
