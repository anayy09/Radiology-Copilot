# Radiology Copilot Backend

Express.js REST API server for the Radiology Copilot medical imaging system.

## Tech Stack

- **Express.js** - Web framework
- **TypeScript** - Type-safe development
- **Prisma ORM** - Database access and migrations
- **PostgreSQL** - Relational database
- **Zod** - Request validation
- **Pino** - Structured logging
- **Multer** - File upload handling
- **Helmet** - Security headers
- **JWT** - Authentication (stubbed for demo)

## Features

- 📤 **File Upload** - Handle DICOM, PNG, JPEG uploads
- 🗄️ **Database** - PostgreSQL with Prisma ORM
- 🔗 **ML Integration** - Communication with ML service
- 🔒 **Security** - Helmet, CORS, rate limiting
- 📊 **Metrics** - System and model statistics
- 📝 **Logging** - Structured JSON logging

## Project Structure

```
src/
├── routes/
│   ├── health.ts           # Health check endpoint
│   ├── studies.ts          # Study CRUD endpoints
│   └── metrics.ts          # Metrics endpoint
├── services/
│   ├── studies.service.ts  # Study business logic
│   ├── ml.service.ts       # ML service client
│   └── metrics.service.ts  # Metrics aggregation
├── middleware/
│   ├── auth.ts             # JWT authentication
│   ├── upload.ts           # File upload config
│   └── errorHandler.ts     # Error handling
├── utils/
│   ├── prisma.ts           # Database client
│   └── logger.ts           # Pino logger
├── app.ts                  # Express app setup
└── index.ts                # Server entry point
prisma/
├── schema.prisma           # Database schema
├── seed.ts                 # Seed data
└── migrations/             # Database migrations
```

## Development

```bash
# Install dependencies
npm install

# Set up environment
cp .env.example .env

# Generate Prisma client
npx prisma generate

# Run database migrations
npx prisma migrate dev

# Seed the database
npx prisma db seed

# Start development server
npm run dev
```

The server runs at http://localhost:4000

## Environment Variables

Create `.env` with:

```env
DATABASE_URL=postgresql://postgres:password@localhost:5432/radiology_copilot
ML_SERVICE_URL=http://localhost:8000
JWT_SECRET=your-secret-key-change-in-production
PORT=4000
NODE_ENV=development
CORS_ORIGIN=http://localhost:3000
STORAGE_PATH=./storage
LOG_LEVEL=debug
```

## Database

### Schema

The database includes these models:

- **User** - Application users
- **Study** - Uploaded medical images
- **FindingPrediction** - AI predictions for findings
- **SaliencyMap** - Grad-CAM visualizations
- **Report** - Draft and finalized reports
- **ModelRun** - ML model tracking

### Commands

```bash
# Create migration
npx prisma migrate dev --name migration_name

# Apply migrations (production)
npx prisma migrate deploy

# Reset database
npx prisma migrate reset

# Open Prisma Studio
npx prisma studio
```

## API Endpoints

### Health

| Endpoint | Method | Description |
|----------|--------|-------------|
| `/api/health` | GET | Health check |

### Studies

| Endpoint | Method | Description |
|----------|--------|-------------|
| `/api/studies/upload` | POST | Upload new study |
| `/api/studies` | GET | List studies (paginated) |
| `/api/studies/:id` | GET | Get study details |
| `/api/studies/:id/report` | PUT | Update study report |

### Metrics

| Endpoint | Method | Description |
|----------|--------|-------------|
| `/api/metrics/overview` | GET | System overview metrics |

### Static Files

| Endpoint | Method | Description |
|----------|--------|-------------|
| `/storage/*` | GET | Serve uploaded files |

## Build

```bash
# Production build
npm run build

# Start production server
npm start
```

## Testing

```bash
# Run tests
npm test

# Run tests with coverage
npm run test:coverage
```

## Linting

```bash
# Run ESLint
npm run lint

# Fix issues
npm run lint -- --fix

# Format with Prettier
npm run format
```

## ML Service Integration

The backend communicates with the ML service via HTTP:

```typescript
// POST /infer
{
  "file_path": "/absolute/path/to/image.png"
}

// Response
{
  "findings": [...],
  "report_text": "...",
  "saliency_maps": [...],
  "inference_time_ms": 1234
}
```
