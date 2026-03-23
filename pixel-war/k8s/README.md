# Pixel War – Déploiement Kubernetes

## Prérequis
- `kubectl` configuré sur un cluster accessible
- Ingress NGINX installé. Pour un cluster local kind (ou sans LB) :
  ```bash
  kubectl apply -f https://raw.githubusercontent.com/kubernetes/ingress-nginx/main/deploy/static/provider/kind/deploy.yaml
  kubectl wait --namespace ingress-nginx --for=condition=available deploy/ingress-nginx-controller --timeout=120s
  kubectl get svc -n ingress-nginx
  ```
  (le service `ingress-nginx-controller` doit être présent en port 80)

## Déploiement
```bash
cd pixel-war/k8s
kubectl apply -f 00-namespace.yaml
kubectl apply -f 00-secrets.yaml
kubectl apply -f 01-redis-headless.yaml
kubectl apply -f 01-redis-statefulset.yaml
kubectl apply -f 02-backend-deployment-service.yaml
kubectl apply -f 03-frontend-deployment-service.yaml
kubectl apply -f 04-ingress.yaml
kubectl apply -f 05-networkpolicies.yaml
```

## Accès via ingress (port-forward)
```bash
# choisir un port libre local, ex : 8090 (changez si occupé)
kubectl port-forward -n ingress-nginx svc/ingress-nginx-controller 8090:80 --address 0.0.0.0
# ajouter dans /etc/hosts (et sous Windows hosts) :
127.0.0.1 pixelwar.local
# test API
curl -H "Host: pixelwar.local" http://127.0.0.1:8090/api/grid
```
Ouvrir dans le navigateur : `http://pixelwar.local:8090/`

⚠️ L'entrée hosts est obligatoire : sans `127.0.0.1 pixelwar.local` la résolution du nom échoue et l'app ne répond pas. Vous pouvez ajouter aussi `127.0.0.1 pixelwar` si vous souhaitez utiliser `http://pixelwar:8090/` en plus.

## Nettoyage
```bash
kubectl delete -f 04-ingress.yaml
kubectl delete -f 05-networkpolicies.yaml
kubectl delete -f 03-frontend-deployment-service.yaml
kubectl delete -f 02-backend-deployment-service.yaml
kubectl delete -f 01-redis-statefulset.yaml
kubectl delete -f 01-redis-headless.yaml
kubectl delete -f 00-secrets.yaml
kubectl delete -f 00-namespace.yaml
```

## Repartir de zéro (fresh)
```bash
kubectl delete -f 04-ingress.yaml
kubectl delete -f 05-networkpolicies.yaml
kubectl delete -f 03-frontend-deployment-service.yaml
kubectl delete -f 02-backend-deployment-service.yaml
kubectl delete -f 01-redis-statefulset.yaml
kubectl delete -f 01-redis-headless.yaml
kubectl delete -f 00-secrets.yaml
kubectl delete -f 00-namespace.yaml

# redeployer ensuite avec la section Déploiement ci-dessus
```

## Secrets
- Le mot de passe Redis est défini dans 00-secrets.yaml (valeur par défaut: pixelwar123). Modifie-le avant de déployer.

## Notes
- Images utilisées par défaut : `youmbiyvan/pixelwar-frontend:latest` et `youmbiyvan/pixelwar-backend:latest` (déjà référencées dans les manifests).

