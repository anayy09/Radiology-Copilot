# Radiology Copilot

> ⚠️ **Disclaimer**: This project is for research and educational purposes only. It is NOT intended for real clinical deployment or medical decision-making.

A production-grade, GPU-backed medical imaging decision support system for chest X-ray analysis. This full-stack web application combines a multimodal AI model (image + text encoders trained contrastively) to provide:

- Multi-label classification of radiological findings
- Calibrated uncertainty estimates
- Grad-CAM saliency maps
- AI-generated draft radiology reports

## Architecture

```
┌─────────────────────────────────────────────────────────────────────┐
│                           RADIOLOGY COPILOT                          │
├─────────────────────────────────────────────────────────────────────┤
│                                                                      │
│  ┌──────────────┐     ┌──────────────┐     ┌──────────────────────┐ │
│  │   Frontend   │────▶│   Backend    │────▶│     ML Service       │ │
│  │  (Next.js)   │     │  (Express)   │     │   (FastAPI/PyTorch)  │ │
│  │  Port: 3000  │     │  Port: 4000  │     │     Port: 8000       │ │
│  └──────────────┘     └──────┬───────┘     └──────────────────────┘ │
│                              │                       │              │
│                              ▼                       ▼              │
│                       ┌──────────────┐        ┌───────────┐         │
│                       │  PostgreSQL  │        │  GPU/CUDA │         │
│                       │  Port: 5432  │        │  GTX 1650 │         │
│                       └──────────────┘        └───────────┘         │
│                                                                      │
└─────────────────────────────────────────────────────────────────────┘
```

## Project Structure

```
radiology-copilot/
├── frontend/          # Next.js 14 + Chakra UI frontend
│   └── src/
│       ├── app/       # App Router pages (dashboard, studies, upload, settings)
│       ├── components/# Reusable UI components (viewer, layout, studies)
│       ├── hooks/     # React Query hooks (useStudies, useMetrics)
│       ├── lib/       # API client and utilities
│       └── theme/     # Chakra UI custom theme
├── backend/           # Express.js REST API gateway
│   └── src/
│       ├── routes/    # API routes (studies, metrics, health)
│       ├── services/  # Business logic (studies, ML client)
│       ├── middleware/# Auth, upload, error handling
│       └── prisma/    # Database schema and migrations
├── ml_service/        # Python ML microservice
│   ├── app/           # FastAPI app, inference, preprocessing
│   ├── training/      # Training scripts (contrastive, classification)
│   ├── models/        # Saved model checkpoints
│   ├── config/        # Training configuration
│   └── scripts/       # Data download scripts
├── db/                # Database initialization scripts
├── deploy/            # Docker Compose and Dockerfiles
└── storage/           # File storage (studies, saliency maps)
```

## Tech Stack

### Frontend
- **Next.js 14** with App Router and TypeScript
- **Chakra UI** for component library and theming
- **TanStack Query (React Query)** for data fetching and caching
- **Axios** for API client
- **React Icons** for iconography

### Backend
- **Express.js** with TypeScript
- **Prisma ORM** for PostgreSQL database access
- **Zod** for request validation
- **Pino** for structured logging
- **Multer** for file uploads
- **Helmet** for security headers
- **JWT** authentication (stubbed for demo)

### ML Service
- **Python 3.10**
- **PyTorch 2.1** with CUDA 11.8
- **MONAI** for medical imaging transforms
- **Hugging Face Transformers** for ClinicalBERT
- **FastAPI** for REST API serving
- **Loguru** for logging

### Database
- **PostgreSQL 15+**

## Prerequisites

- **Node.js 18+** and npm
- **Python 3.10**
- **PostgreSQL 15+** (local or Docker)
- **NVIDIA GPU** with CUDA 11.x support (GTX 1650 4GB+ recommended)
- **Docker and Docker Compose** (optional, for containerized deployment)

## Quick Start (Local Development)

### 1. Clone and Setup

```bash
git clone https://github.com/yourusername/radiology-copilot.git
cd radiology-copilot
```

### 2. Database Setup

```bash
# Ensure PostgreSQL is running, then create database
psql -U postgres -c "CREATE DATABASE radiology_copilot;"
```

### 3. Backend Setup

```bash
cd backend
npm install

# Configure environment
cp .env.example .env
# Edit .env with your DATABASE_URL

# Run migrations and seed
npx prisma migrate dev
npx prisma db seed

# Start server (runs on port 4000)
npm run dev
```

### 4. ML Service Setup

```bash
cd ml_service

# Create virtual environment
python -m venv venv
.\venv\Scripts\activate  # Windows
# source venv/bin/activate  # Linux/Mac

# Install PyTorch with CUDA 11.8
pip install torch==2.1.0+cu118 torchvision==0.16.0+cu118 --index-url https://download.pytorch.org/whl/cu118

# Install dependencies
pip install -r requirements.txt

# Generate training data (optional - for training)
python -m scripts.download_data --num_train 1000 --num_val 200

# Train model (optional - pre-trained model included)
python -m training.train --config config/train_config.yaml --epochs 25

# Start service (runs on port 8000)
uvicorn app.main:app --host 0.0.0.0 --port 8000
```

### 5. Frontend Setup

```bash
cd frontend
npm install

# Configure environment
cp .env.example .env.local

# Start development server (runs on port 3000)
npm run dev
```

### 6. Access the Application

Open http://localhost:3000 in your browser.

## Docker Deployment

```bash
cd deploy

# Copy and configure environment
cp .env.example .env

# Build and start all services
docker-compose up -d

# Run database migrations
docker-compose exec backend npx prisma migrate deploy
docker-compose exec backend npx prisma db seed

# View logs
docker-compose logs -f
```

## Features

### Dashboard
- Quick statistics overview
- Recent studies list
- System health status

### Study Management
- Upload chest X-rays (DICOM, PNG, JPEG)
- Paginated study list with filtering
- Study status tracking (Pending → Processing → Completed → Reviewed)

### Image Viewer
- Display uploaded X-ray images
- Saliency map overlay toggle
- DICOM viewer integration ready

### AI Analysis
- 14-class multi-label classification
- Probability scores with uncertainty intervals
- Visual uncertainty indicators (color-coded)

### Report Generation
- AI-generated draft reports
- Rich text editing
- Report finalization and export

### Settings
- Display preferences
- Notification settings
- System information

## API Documentation

### Backend API (Port 4000)

| Endpoint | Method | Description |
|----------|--------|-------------|
| `/api/health` | GET | Health check |
| `/api/studies/upload` | POST | Upload new study |
| `/api/studies` | GET | List studies (paginated) |
| `/api/studies/:id` | GET | Get study details |
| `/api/studies/:id/report` | PUT | Update report |
| `/api/metrics/overview` | GET | System metrics |

### ML Service API (Port 8000)

| Endpoint | Method | Description |
|----------|--------|-------------|
| `/health` | GET | Health check with GPU status |
| `/infer` | POST | Run inference (file path) |
| `/infer/upload` | POST | Run inference (file upload) |

## Supported Findings

The model classifies 14 radiological findings:

| Finding | Description |
|---------|-------------|
| Atelectasis | Lung collapse |
| Cardiomegaly | Enlarged heart |
| Consolidation | Lung tissue filled with fluid |
| Edema | Fluid accumulation |
| Effusion | Pleural fluid |
| Emphysema | Air trapped in lungs |
| Fibrosis | Lung scarring |
| Hernia | Organ protrusion |
| Infiltration | Substance in lung tissue |
| Mass | Abnormal growth |
| Nodule | Small round lesion |
| Pleural Thickening | Thickened pleura |
| Pneumonia | Lung infection |
| Pneumothorax | Collapsed lung |

## Running Tests

```bash
# Backend tests
cd backend && npm test

# Frontend tests  
cd frontend && npm test

# ML service tests
cd ml_service && pytest tests/ -v
```

## Environment Variables

### Backend (.env)
```env
DATABASE_URL=postgresql://user:pass@localhost:5432/radiology_copilot
ML_SERVICE_URL=http://localhost:8000
JWT_SECRET=your-secret-key
PORT=4000
STORAGE_PATH=./storage
```

### Frontend (.env.local)
```env
NEXT_PUBLIC_API_URL=http://localhost:4000/api
NEXT_PUBLIC_STORAGE_URL=http://localhost:4000/storage
```

### ML Service (.env)
```env
MODEL_PATH=./models/radiology_vit_v1.pt
STORAGE_PATH=./storage
DEBUG=false
```

## License

MIT License - See [LICENSE](LICENSE) file for details.

## Contributing

1. Fork the repository
2. Create a feature branch (`git checkout -b feature/amazing-feature`)
3. Commit your changes (`git commit -m 'Add amazing feature'`)
4. Push to the branch (`git push origin feature/amazing-feature`)
5. Open a Pull Request

---

**⚠️ Important**: This is a research and educational project. Do not use for actual clinical diagnosis or treatment decisions.
