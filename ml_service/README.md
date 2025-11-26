# Radiology Copilot ML Service

Python microservice for AI-powered chest X-ray analysis using PyTorch and FastAPI.

## Tech Stack

- **Python 3.10** - Runtime
- **PyTorch 2.1** - Deep learning framework
- **CUDA 11.8** - GPU acceleration
- **MONAI** - Medical imaging transforms
- **FastAPI** - REST API framework
- **Hugging Face Transformers** - ClinicalBERT encoder
- **Loguru** - Structured logging

## Features

- 🧠 **Vision Transformer** - ViT-B/16 for image encoding
- 📊 **Multi-label Classification** - 14 CXR findings
- 📈 **Uncertainty Estimation** - Calibrated confidence intervals
- 🔥 **Grad-CAM** - Saliency map generation
- 📝 **Report Generation** - AI-generated radiology reports
- ⚡ **GPU Optimized** - Mixed precision, efficient batching

## Project Structure

```
ml_service/
├── app/
│   ├── main.py             # FastAPI application
│   ├── config.py           # Configuration settings
│   ├── models.py           # Pydantic models
│   ├── inference.py        # Inference service
│   ├── preprocessing.py    # Image preprocessing
│   ├── architecture.py     # Model architecture
│   ├── grad_cam.py         # Saliency generation
│   ├── report_generator.py # Report generation
│   └── data/
│       └── dataset.py      # Dataset classes
├── training/
│   ├── train.py            # Classification training
│   └── contrastive.py      # Contrastive pretraining
├── scripts/
│   └── download_data.py    # Data generation/download
├── models/                 # Saved checkpoints
├── config/
│   └── train_config.yaml   # Training configuration
├── data/                   # Training data
├── checkpoints/            # Training checkpoints
├── logs/                   # TensorBoard logs
└── tests/                  # Unit tests
```

## Prerequisites

- Python 3.10
- NVIDIA GPU with CUDA 11.x support
- 4GB+ VRAM (GTX 1650 or better)

## Installation

```bash
# Create virtual environment
python -m venv venv

# Activate (Windows)
.\venv\Scripts\activate

# Activate (Linux/Mac)
source venv/bin/activate

# Install PyTorch with CUDA 11.8
pip install torch==2.1.0+cu118 torchvision==0.16.0+cu118 --index-url https://download.pytorch.org/whl/cu118

# Install other dependencies
pip install -r requirements.txt
```

## Running the Service

```bash
# Development (with reload)
uvicorn app.main:app --reload --port 8000

# Production
uvicorn app.main:app --host 0.0.0.0 --port 8000 --workers 1
```

The service runs at `http://localhost:8000`

## API Endpoints

| Endpoint | Method | Description |
|----------|--------|-------------|
| `/health` | GET | Health check with GPU status |
| `/infer` | POST | Run inference (file path) |
| `/infer/upload` | POST | Run inference (file upload) |

### Inference Request

```json
{
  "file_path": "/absolute/path/to/image.png"
}
```

### Inference Response

```json
{
  "findings": [
    {
      "label": "Cardiomegaly",
      "probability": 0.85,
      "uncertainty_low": 0.78,
      "uncertainty_high": 0.92
    }
  ],
  "report_text": "CHEST X-RAY REPORT...",
  "saliency_maps": [
    {
      "label": "Cardiomegaly",
      "path": "saliency/study_123_Cardiomegaly.png"
    }
  ],
  "inference_time_ms": 1234,
  "model_version": "1.0.0"
}
```

## Training

### Generate Sample Data

```bash
# Generate synthetic training data
python -m scripts.download_data --num_train 1000 --num_val 200
```

### Train Model

```bash
# Run training (uses config/train_config.yaml)
python -m training.train --config config/train_config.yaml --epochs 25

# With custom settings
python -m training.train --batch_size 8 --lr 0.0001 --epochs 50
```

### Training Configuration

Edit `config/train_config.yaml`:

```yaml
model:
  name: "RadiologyViT"
  version: "1.0.0"
  image_size: 224
  patch_size: 16
  embed_dim: 768
  num_heads: 12
  num_layers: 12
  num_classes: 14

training:
  batch_size: 8
  learning_rate: 0.0001
  epochs: 25
  mixed_precision: true
```

## Model Architecture

### Vision Transformer (ViT)

- **Input**: 224x224 RGB images
- **Patch Size**: 16x16
- **Embedding Dimension**: 768
- **Transformer Layers**: 12
- **Attention Heads**: 12
- **Parameters**: ~86M

### Classification Head

Multi-label classifier for 14 CXR findings:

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

## GPU Optimization

Optimized for GTX 1650 (4GB VRAM):

- ✅ Mixed precision training (FP16)
- ✅ Gradient checkpointing
- ✅ Efficient batch sizes (8-16)
- ✅ Model caching (no reload per request)
- ✅ CUDA memory management

## Testing

```bash
# Run all tests
pytest tests/ -v

# Run specific test
pytest tests/test_inference.py -v

# With coverage
pytest tests/ --cov=app --cov-report=html
```

## Environment Variables

Create `.env` (optional):

```env
MODEL_PATH=./models/radiology_vit_v1.pt
STORAGE_PATH=./storage
HOST=0.0.0.0
PORT=8000
DEBUG=false
```

## Linting & Formatting

```bash
# Format with Black
black app/ training/ scripts/ tests/

# Sort imports
isort app/ training/ scripts/ tests/

# Type checking
mypy app/
```
