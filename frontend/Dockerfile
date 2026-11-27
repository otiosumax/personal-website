FROM node:22-alpine AS build
WORKDIR /app

# Corepack ставит ту версию pnpm, что указана в packageManager
RUN corepack enable

# Сначала только манифесты, чтобы слой с зависимостями кэшировался
COPY package.json pnpm-lock.yaml ./
RUN --mount=type=cache,id=pnpm,target=/root/.local/share/pnpm/store \
    pnpm install --frozen-lockfile

COPY . .
RUN pnpm run build

FROM nginx:alpine
COPY nginx.conf /etc/nginx/conf.d/default.conf
COPY --from=build /app/dist /usr/share/nginx/html
