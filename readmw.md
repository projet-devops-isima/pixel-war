📘 ISIMA Pixel War 2026 – Projet DevOps
Réalisé par : Yvan Youmbi, Frédéric Onana, Amine Rannen

🎯 Présentation du projet
Ce projet consiste à transformer un prototype de Pixel War en une plateforme Cloud‑Native, résiliente, automatisée et observée de bout en bout.
L’objectif n’est pas la complexité du jeu, mais la maîtrise de la chaîne DevOps : conteneurisation, IaC, orchestration, CI/CD, sécurité et observabilité.
Une Pixel War est une grille collaborative où chaque utilisateur peut modifier un pixel. L’état de la grille doit être partagé, persistant et accessible en temps réel.

🧱 Architecture générale
L’application repose sur trois composants principaux :
- Frontend : React, affichant une grille 50×50 et permettant de modifier un pixel.
- Backend : FastAPI, exposant les endpoints /grid, /pixel et /metrics.
- Base de données : Redis, stockant la grille sous forme clé‑valeur.
L’infrastructure et le déploiement utilisent :
- Docker pour la conteneurisation
- Docker Compose pour l’environnement local
- Terraform pour le provisioning
- Ansible pour la configuration des serveurs
- Kubernetes pour l’orchestration
- Prometheus + Grafana pour l’observabilité
- GitHub Actions pour la CI/CD

pixel-war/
│
├── backend/
│   ├── main.py
│   ├── requirements.txt
│   └── Dockerfile
│
├── frontend/
│   ├── src/
│   ├── public/
│   └── Dockerfile
│
├── infra/
│   ├── terraform/
│   └── ansible/
│
├── k8s/
│   ├── backend-deployment.yaml
│   ├── frontend-deployment.yaml
│   ├── redis-statefulset.yaml
│   ├── services.yaml
│   └── ingress.yaml
│
├── .github/workflows/
│   └── ci-cd.yaml
│
└── docker-compose.yml

🚀 Fonctionnalités du MVP
Backend FastAPI
- GET /grid : renvoie la grille complète
- POST /pixel : modifie un pixel
- Connexion Redis
- Endpoint /metrics compatible Prometheus
- CORS activé pour le frontend

Frontend React
- Affichage d’une grille 50×50
- Clic sur une case → modification du pixel
- Rafraîchissement automatique de la grille
- Interface simple et responsive
Redis
- Stockage persistant de la grille
- Format : "x:y" → couleur ou grille JSON complète

🐳 Conteneurisation Docker
Backend
- Multi‑stage build
- Image légère python:3.11-slim
- User non‑root
- Uvicorn en production
Frontend
- Build React → Nginx
- Image finale nginx:alpine
Redis
- Image officielle redis:7
- Volume persistant

🧪 Lancement en local (Docker Compose)
Depuis la racine du projet :
docker-compose up --build

Services accessibles :
- Frontend : http://localhost:3000
- Backend : http://localhost:8000
- Redis : interne au réseau Docker

☸️ Déploiement Kubernetes
Les manifests K8s incluent :
- Deployments pour backend et frontend
- StatefulSet pour Redis
- Services (ClusterIP)
- Ingress pour exposer l’application
- PVC pour la persistance Redis
- NetworkPolicies pour sécuriser les flux
- Probes (liveness/readiness)
- PodSecurityContext (user non‑root)

📊 Observabilité
Prometheus
- Scraping du backend via /metrics
- Metrics : nombre de pixels modifiés, latence API, etc.
Grafana
- Dashboard cluster
- Dashboard application
- Visualisation des métriques FastAPI

🔄 CI/CD – GitHub Actions
Pipeline complet :
- Lint + tests
- Build des images Docker
- Scan de sécurité (Trivy)
- Push vers registry
- Déploiement automatique sur Kubernetes

🔐 Sécurité
- Secrets gérés via Kubernetes Secrets
- Conteneurs exécutés en non‑root
- NetworkPolicies restrictives
- Images minimales (slim/alpine)
- Aucun secret dans Git
- Scan des images dans la CI

🧩 Résilience
- Redis persistant via PVC
- Redéploiement automatique des pods
- Backend et frontend répliqués
- Probes pour détecter les pannes
- Infrastructure reproductible via Terraform + Ansible

📝 Auteurs
Projet réalisé par :
- Yvan Youmbi
- Frédéric Onana
- Amine Rannen
Dans le cadre du module DevOps – ISIMA 2026.
