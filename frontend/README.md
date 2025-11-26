# Radiology Copilot Frontend

Modern, responsive web interface for the Radiology Copilot medical imaging system built with Next.js 14 and Chakra UI.

## Tech Stack

- **Next.js 14** - React framework with App Router
- **TypeScript** - Type-safe development
- **Chakra UI** - Component library with custom medical theme
- **TanStack Query** - Data fetching and caching
- **Axios** - HTTP client
- **React Icons** - Icon library

## Features

- 📊 **Dashboard** - Overview stats and recent studies
- 📁 **Studies List** - Paginated table with filtering
- ⬆️ **Upload** - Drag-and-drop file upload
- 🔬 **Image Viewer** - Display X-rays with saliency overlays
- 📝 **Report Editor** - Edit and finalize AI-generated reports
- ⚙️ **Settings** - User preferences and system info
- 📱 **Responsive** - Works on desktop and mobile

## Project Structure

```
src/
├── app/                    # Next.js App Router
│   ├── (dashboard)/        # Dashboard layout group
│   │   ├── page.tsx        # Home/Dashboard
│   │   ├── studies/        # Studies list and detail pages
│   │   ├── upload/         # Upload page
│   │   ├── metrics/        # System metrics
│   │   └── settings/       # User settings
│   ├── layout.tsx          # Root layout
│   └── providers.tsx       # Context providers
├── components/
│   ├── common/             # Shared components (Pagination)
│   ├── layout/             # Layout components (Sidebar, TopBar)
│   ├── studies/            # Study-related components
│   └── viewer/             # Image viewer components
├── hooks/                  # Custom React hooks
│   ├── useStudies.ts       # Study data hooks
│   └── useMetrics.ts       # Metrics data hooks
├── lib/
│   ├── api/                # API client
│   └── utils.ts            # Utility functions
└── theme/
    └── index.ts            # Chakra UI custom theme
```

## Development

```bash
# Install dependencies
npm install

# Set up environment
cp .env.example .env.local

# Start development server
npm run dev
```

The app runs at http://localhost:3000

## Environment Variables

Create `.env.local` with:

```env
NEXT_PUBLIC_API_URL=http://localhost:4000/api
NEXT_PUBLIC_STORAGE_URL=http://localhost:4000/storage
NEXT_PUBLIC_APP_NAME=Radiology Copilot
NEXT_PUBLIC_APP_VERSION=1.0.0
```

## Build

```bash
# Production build
npm run build

# Start production server
npm start
```

## Testing

```bash
npm test
```

## Linting

```bash
# Run ESLint
npm run lint

# Fix issues
npm run lint -- --fix
```

## Theme Customization

The custom Chakra UI theme is defined in `src/theme/index.ts`:

- **Colors**: Medical-friendly blue/teal palette
- **Typography**: Clean, readable fonts
- **Components**: Custom Card, Button, and Badge variants

## API Integration

The frontend communicates with the backend via:

- `useStudies()` - Fetch studies list
- `useStudy(id)` - Fetch single study
- `useUploadStudy()` - Upload new study
- `useUpdateReport()` - Update study report
- `useOverviewMetrics()` - Fetch system metrics
