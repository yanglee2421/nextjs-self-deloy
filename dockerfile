FROM node:24-alpine AS base

WORKDIR /app
COPY . .
RUN corepack enable
RUN pnpm i
RUN pnpm -F nextjs build

EXPOSE 3000

CMD ["pnpm", "-F", "nextjs", "start"]