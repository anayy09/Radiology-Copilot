# Radiology Copilot Backend

Express.js API server for the Radiology Copilot application.

## Development

```bash
npm install
npx prisma generate
npx prisma migrate dev
npm run dev
```

## Build

```bash
npm run build
npm start
```

## Testing

```bash
npm test
```

## API Endpoints

- `GET /api/health` - Health check
- `POST /api/studies/upload` - Upload a new study
- `GET /api/studies` - List all studies
- `GET /api/studies/:id` - Get study details
- `PUT /api/studies/:id/report` - Update study report
- `GET /api/metrics/overview` - Get system metrics

## Environment Variables

See `.env.example` for required environment variables.
