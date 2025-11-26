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
│  │  Port: 3000  │     │  Port: 3001  │     │     Port: 8000       │ │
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
├── frontend/          # Next.js + Chakra UI frontend
├── backend/           # Express.js REST API gateway
├── ml_service/        # Python ML microservice (FastAPI + PyTorch)
├── db/                # Database migrations and seeds
├── deploy/            # Docker compose and configurations
├── data/              # Data scripts and sample datasets
└── docs/              # Additional documentation
```

## Tech Stack

### Frontend
- **Next.js 14** with App Router
- **TypeScript**
- **Chakra UI** for component library
- **TanStack Query** for data fetching
- **Cornerstone.js** for DICOM viewing

### Backend
- **Express.js** with TypeScript
- **Prisma ORM** for database access
- **Zod** for validation
- **Pino** for structured logging
- **JWT** authentication (stubbed)

### ML Service
- **Python 3.10**
- **PyTorch 2.x** with CUDA 11.x
- **MONAI** for medical imaging transforms
- **Hugging Face Transformers** for ClinicalBERT
- **FastAPI** for serving

### Database
- **PostgreSQL 15**

## Prerequisites

- Node.js 18+ and npm
- Python 3.10
- NVIDIA GPU with CUDA 11.2+ (GTX 1650 or better)
- Docker and Docker Compose
- PostgreSQL 15 (or use Docker)

## Quick Start with Docker

```bash
# Clone the repository
git clone https://github.com/your-org/radiology-copilot.git
cd radiology-copilot

# Copy environment files
cp deploy/.env.example deploy/.env

# Start all services
cd deploy
docker-compose up -d

# Run database migrations
docker-compose exec backend npx prisma migrate deploy
docker-compose exec backend npx prisma db seed
```

Access the application at http://localhost:3000

## Local Development Setup

### 1. Backend Setup

```bash
cd backend
npm install

# Set up environment
cp .env.example .env
# Edit .env with your database URL

# Run migrations
npx prisma migrate dev
npx prisma db seed

# Start development server
npm run dev
```

### 2. Frontend Setup

```bash
cd frontend
npm install

# Set up environment
cp .env.example .env.local

# Start development server
npm run dev
```

### 3. ML Service Setup

```bash
cd ml_service

# Create conda environment (recommended)
conda create -n radiology-copilot python=3.10
conda activate radiology-copilot

# Install PyTorch with CUDA 11.x
pip install torch==2.1.0+cu118 torchvision==0.16.0+cu118 --index-url https://download.pytorch.org/whl/cu118

# Install other dependencies
pip install -r requirements.txt

# Start the service
uvicorn app.main:app --host 0.0.0.0 --port 8000 --reload
```

## Running Tests

```bash
# Backend tests
cd backend && npm test

# Frontend tests
cd frontend && npm test

# ML service tests
cd ml_service && pytest
```

## API Documentation

### Backend API (Port 3001)
- `POST /api/studies/upload` - Upload new study
- `GET /api/studies` - List studies (paginated)
- `GET /api/studies/:id` - Get study details
- `PUT /api/studies/:id/report` - Update report
- `GET /api/metrics/overview` - Get system metrics
- `GET /api/health` - Health check

### ML Service API (Port 8000)
- `POST /infer` - Run inference on image
- `GET /health` - Health check

## Model Architecture

The ML pipeline consists of:

1. **Vision Encoder**: ViT-B/16 pretrained on chest X-rays
2. **Text Encoder**: BioClinicalBERT for radiology reports
3. **Contrastive Pretraining**: CLIP-style image-text alignment
4. **Classification Head**: Multi-label classifier for 14 CXR findings
5. **Report Decoder**: Lightweight transformer for report generation
6. **Uncertainty Calibration**: Temperature scaling

### Supported Findings
- Cardiomegaly
- Consolidation
- Edema
- Effusion
- Emphysema
- Fibrosis
- Hernia
- Infiltration
- Mass
- Nodule
- Pleural Thickening
- Pneumonia
- Pneumothorax
- Atelectasis

## Configuration

### Environment Variables

See `.env.example` files in each service directory for required environment variables.

Key variables:
- `DATABASE_URL` - PostgreSQL connection string
- `ML_SERVICE_URL` - URL of the ML service
- `JWT_SECRET` - Secret for JWT tokens
- `STORAGE_PATH` - Path for file storage

## License

MIT License - See LICENSE file for details.

## Contributing

1. Fork the repository
2. Create a feature branch
3. Make your changes
4. Run tests
5. Submit a pull request

## Authors

- Your Team Name

---

**Note**: This is a research project. Do not use for actual clinical diagnosis.
