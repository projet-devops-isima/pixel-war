# ---- Build stage ----
FROM node:18-alpine AS builder

WORKDIR /app

COPY package.json package-lock.json ./
RUN npm install

COPY . .
RUN npm run build

# ---- Runtime stage ----
FROM nginx:alpine

# Copier le build React dans nginx
COPY --from=builder /app/build /usr/share/nginx/html

# Supprimer la config par défaut et exposer le port
EXPOSE 80

CMD ["nginx", "-g", "daemon off;"]