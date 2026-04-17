ARG NODE_VERSION=24-alpine

# ---- Stage 1: deps ----
FROM node:${NODE_VERSION} AS deps
WORKDIR /app
COPY .npmrc package.json pnpm-lock.yaml pnpm-workspace.yaml ./
COPY packages/nextjs/package.json ./packages/nextjs/
RUN corepack enable pnpm
RUN pnpm i --frozen-lockfile

# ---- Stage 2: build ----
FROM node:${NODE_VERSION} AS build
ARG NODE_ENV=production
ARG DATABASE_URL
WORKDIR /app
COPY --from=deps /app .
COPY . .
RUN corepack enable pnpm
RUN pnpm -F nextjs db:generate
RUN pnpm -F nextjs build

# ---- Stage 3: runner ----
FROM node:${NODE_VERSION} AS runner
ENV NODE_ENV=production
WORKDIR /app
COPY --from=build --chown=node:node /app/packages/nextjs/.next/standalone .
COPY --from=build --chown=node:node /app/packages/nextjs/.next/static ./packages/nextjs/.next/static
COPY --from=build --chown=node:node /app/packages/nextjs/.next/cache ./packages/nextjs/.next/cache
COPY --from=build --chown=node:node /app/packages/nextjs/public ./packages/nextjs/public
USER node
EXPOSE 3000
CMD ["node", "packages/nextjs/server.js"]