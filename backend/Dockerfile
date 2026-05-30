# Stage 1: Build stage for installing dependencies
FROM python:3.11-slim AS builder

WORKDIR /app

# Install system compiler tools needed for compiling any C extensions
RUN apt-get update && apt-get install -y --no-install-recommends \
    build-essential \
    && rm -rf /var/lib/apt/lists/*

COPY requirements.txt .

# Install dependencies into user directory to avoid global pollution
RUN pip install --no-cache-dir --user -r requirements.txt

# Stage 2: Final runner stage
FROM python:3.11-slim AS runner

WORKDIR /app

# Copy dependencies and set path
COPY --from=builder /root/.local /root/.local
ENV PATH=/root/.local/bin:$PATH

# Ensure python logs are printed directly to stdout/stderr without buffering
ENV PYTHONUNBUFFERED=1

# Copy project source files
COPY . .

# Expose microservice port
EXPOSE 8000

# Periodic microservice health checks
HEALTHCHECK --interval=30s --timeout=5s --start-period=5s --retries=3 \
  CMD python -c "import urllib.request; urllib.request.urlopen('http://localhost:8000/health')" || exit 1

# Set entry point command as specified in prompt
CMD ["uvicorn", "app:app", "--host", "0.0.0.0", "--port", "8000"]
