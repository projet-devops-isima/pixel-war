# ---- Build stage ----
FROM python:3.11-slim AS builder

WORKDIR /app

# Installer dépendances système minimales
RUN apt-get update && apt-get install -y --no-install-recommends build-essential

# Copier requirements
COPY requirements.txt .

# Installer dépendances dans un dossier isolé
RUN pip install --prefix=/install -r requirements.txt

# ---- Runtime stage ----
FROM python:3.11-slim

WORKDIR /app

# Copier les dépendances installées
COPY --from=builder /install /usr/local

# Copier le code
COPY . .

# Créer un user non-root
RUN useradd -m appuser
USER appuser

EXPOSE 8000

CMD ["uvicorn", "main:app", "--host", "0.0.0.0", "--port", "8000"]