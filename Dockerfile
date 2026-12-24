FROM node:26-bookworm-slim AS build

WORKDIR /app

COPY package.json pnpm-lock.yaml pnpm-workspace.yaml ./
# Node 26 no longer bundles corepack; install the pnpm version pinned in package.json.
RUN npm install -g "pnpm@$(node -p "require('./package.json').packageManager.replace('pnpm@', '')")" \
  && pnpm install --frozen-lockfile

COPY . .
RUN pnpm build

FROM nginx:stable-alpine
COPY --from=build /app/dist/portfolio/browser /usr/share/nginx/html
EXPOSE 80
