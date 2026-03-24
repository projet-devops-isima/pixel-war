📘 ISIMA Pixel War 2026 – Projet DevOps
Réalisé par : Yvan Youmbi, Frédéric Onana

## Présentation
Pixel War est une application collaborative en temps réel avec une grille partagée 50x50 :
- Frontend React
- Backend FastAPI
- Redis pour la persistance

Le projet est orienté DevOps : conteneurisation, orchestration Kubernetes, sécurité, CI/CD et observabilité.

## Choix techniques (résumé)
- Environnement local sans cloud provider : choix assumé pour valider toute la chaîne DevOps de manière reproductible sur machine de dev.
- Backend en 2 pods : améliore la résilience (continuité de service si un pod tombe).
- Redis StatefulSet + stockage persistant : l'état de la grille survit aux redémarrages.
- Sécurité K8s : Secret, NetworkPolicies, conteneurs non-root, capabilities minimales.
- CI/CD : lint/tests, build, scan sécurité Trivy, push images, déploiement K8s conditionnel.

## État actuel implémenté
- Docker Compose local opérationnel
- Kubernetes opérationnel (namespace, deployments, services, ingress)
- Sécurité K8s mise en place :
	- Secrets
	- NetworkPolicies
	- SecurityContext non-root
- Observabilité : Prometheus + Grafana (dashboard Pixel War)
- CI/CD GitHub Actions : lint/tests, build, scan Trivy, push GHCR, job de déploiement K8s test

## Démarrage rapide en local (Docker Compose)
Depuis `pixel-war/` :
```bash
docker compose up --build
```

Accès :
- Frontend : http://localhost:8080
- Backend : http://localhost:8000

## Lancer le projet sur sa machine 
1. Local rapide : Docker Compose (commande ci-dessus).
2. Kubernetes local (kind) : suivre [pixel-war/k8s/README.md](pixel-war/k8s/README.md).
3. IaC (Terraform/Ansible) : suivre [pixel-war/infra/README.md](pixel-war/infra/README.md).

## Déploiement Kubernetes (kind)
La procédure complète (incluant tests de validation et observabilité) est documentée dans :
- `pixel-war/k8s/README.md`

## CI/CD
Workflow GitHub Actions :
- `.github/workflows/ci-cd.yml`

Secrets CI attendus :
- `KUBE_CONFIG_DATA` : kubeconfig encodé en base64
- `REDIS_PASSWORD` : mot de passe Redis injecté au déploiement
- `DEPLOY_ENABLED` : mettre `true` pour autoriser le job de déploiement (sinon il est ignoré, actuellement a false)

### Ajouter les GitHub Secrets
1. Ouvrir le repo GitHub -> `Settings` -> `Secrets and variables` -> `Actions`.
2. Cliquer `New repository secret` et ajouter :
	 - `REDIS_PASSWORD`
	 - `KUBE_CONFIG_DATA`

Pour générer `KUBE_CONFIG_DATA` :
- Linux/macOS :
	```bash
	base64 -w 0 ~/.kube/config
	```
- PowerShell (Windows) :
	```powershell
	[Convert]::ToBase64String([IO.File]::ReadAllBytes("$HOME/.kube/config"))
	```

Colle la sortie base64 complète dans la valeur du secret `KUBE_CONFIG_DATA`.

Notes :
- Le job `deploy-k8s-test` s'exécute seulement sur `main` si `DEPLOY_ENABLED=true` et si les secrets de déploiement existent.
- 100% en cluster local kind, et ca utilise plutôt Terraform/Ansible pour le déploiement local.
- Sans self-hosted runner accessible au cluster, la partie deploy CI/CD est volontairement ignorée (skipped) pour éviter un pipeline en échec a cause du problem de runner.

## Observabilité
Manifests Prometheus + Grafana :
- `pixel-war/k8s/observability/06-observability.yaml`

Dashboard Grafana inclus :
- Pixel modifies (total)
- API up targets
- Pixel updates / min

## Prochaines étapes
- Terraform + Ansible (provisioning/configuration infra)


## Documentation détaillée
- Déploiement K8s, tests et observabilité : [pixel-war/k8s/README.md](pixel-war/k8s/README.md)
- IaC Terraform/Ansible : [pixel-war/infra/README.md](pixel-war/infra/README.md)

## Auteurs
- Yvan Youmbi
- Frédéric Onana

Module DevOps – ISIMA 2026.
