# Builder
FROM node:26-alpine AS builder

WORKDIR /app

COPY . .

RUN npm ci && npm run build

# Executer
FROM nginx:1.30-alpine

COPY --from=builder /app/src /usr/share/nginx/html

EXPOSE 80
