# syntax=docker/dockerfile:1
# Site da Rede pela Soberania Digital (SvelteKit + adapter-node).
# A imagem não leva chave nenhuma: PUBLIC_SUPABASE_URL e
# PUBLIC_SUPABASE_ANON_KEY chegam em tempo de execução.

FROM node:24-slim AS build
WORKDIR /app
COPY package.json package-lock.json .npmrc ./
COPY patches ./patches
RUN npm ci --no-audit --no-fund
COPY . .
RUN npm run build && npm prune --omit=dev

FROM node:24-slim
WORKDIR /app
ENV NODE_ENV=production \
    PORT=3000 \
    HOST=0.0.0.0 \
    ORIGIN=https://novo.soberania.digital
COPY --from=build --chown=node:node /app/build ./build
COPY --from=build --chown=node:node /app/node_modules ./node_modules
COPY --from=build --chown=node:node /app/package.json ./package.json
USER node
EXPOSE 3000
CMD ["node", "build"]
