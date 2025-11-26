# Radiology Copilot ML Service

Python microservice for AI-powered chest X-ray analysis.

## Features

- Vision Transformer (ViT) for image encoding
- Multi-label classification for 14 CXR findings
- Calibrated uncertainty estimation
- Grad-CAM saliency map generation
- AI-generated radiology reports
- ClinicalBERT text encoder for contrastive learning

## Development Setup

### Prerequisites

- Python 3.10
- CUDA 11.x (for GPU support)
- NVIDIA GPU (GTX 1650 or better recommended)

### Installation

```bash
# Create virtual environment
python -m venv venv
source venv/bin/activate  # On Windows: venv\Scripts\activate

# Install PyTorch with CUDA
pip install torch==2.1.0+cu118 torchvision==0.16.0+cu118 --index-url https://download.pytorch.org/whl/cu118

# Install other dependencies
pip install -r requirements.txt
```

### Running the Service

```bash
# Development
uvicorn app.main:app --reload --port 8000

# Production
uvicorn app.main:app --host 0.0.0.0 --port 8000 --workers 1
```

### API Endpoints

- `GET /health` - Health check
- `POST /infer` - Run inference on an image file path
- `POST /infer/upload` - Run inference on uploaded file

## Training

### Prepare Data

```bash
# Generate sample data for testing
python -m scripts.download_data --dataset sample --output_dir data --num_samples 100

# For real training, download NIH ChestX-ray14 or CheXpert
python -m scripts.download_data --dataset nih --output_dir data/nih
```

### Run Training

```bash
# Classification training
python -m training.train --config config/train_config.yaml

# Contrastive pretraining (requires paired image-report data)
python -m training.contrastive --config config/contrastive_config.yaml
```

## Testing

```bash
pytest tests/ -v
```

## Model Architecture

The model uses a Vision Transformer (ViT) encoder with:
- Patch size: 16x16
- Embedding dimension: 768
- 12 transformer layers
- 12 attention heads

Classification head outputs probabilities for 14 CXR findings:
- Atelectasis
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

## GPU Optimization

The service is optimized for GTX 1650 (4GB VRAM):
- Mixed precision training with AMP
- Gradient checkpointing
- Efficient batch sizes
- Model caching to avoid reloading

## Environment Variables

See `.env.example` for configuration options.
