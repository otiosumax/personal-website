FROM node:22-alpine AS build
WORKDIR /app

# Сначала только манифесты, чтобы слой с зависимостями кэшировался
COPY package.json package-lock.json ./
RUN npm ci

COPY . .
# Сайт раздаётся с корня домена, поэтому base из vite.config переопределяем
RUN npm run build -- --base=/

FROM nginx:alpine
COPY nginx.conf /etc/nginx/conf.d/default.conf
COPY --from=build /app/dist /usr/share/nginx/html
