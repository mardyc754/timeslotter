FROM node:22-alpine AS base

ENV PNPM_HOME="/root/.local/share/pnpm"
ENV PATH="${PATH}:${PNPM_HOME}"

RUN apk add --no-cache libc6-compat && \
    corepack enable && \
    pnpm install turbo --global
 
FROM base AS builder
RUN apk add --no-cache openssl
WORKDIR /app
COPY package.json pnpm-lock.yaml* ./

COPY . .
RUN turbo prune admin-server --docker

 
FROM base AS installer
WORKDIR /app
 
COPY .gitignore .gitignore
# COPY reset.d.ts reset.d.ts # only if you're using ts-reset library
COPY --from=builder /app/out/json/ .
COPY --from=builder /app/out/pnpm-lock.yaml ./pnpm-lock.yaml
COPY --from=builder /app/out/pnpm-workspace.yaml ./pnpm-workspace.yaml
COPY --from=builder /app/out/full/ .
 
RUN pnpm install --frozen-lockfile
COPY turbo.json turbo.json

RUN turbo run db:generate

RUN turbo run build --filter=admin-server...
 
FROM node:22-alpine AS runner
WORKDIR /app
 

RUN apk add --no-cache openssl && \
addgroup --system --gid 1001 nodejs && \
adduser --system --uid 1001 nodejs


COPY --from=installer --chown=nodejs:nodejs /app/package.json ./package.json
COPY --from=installer --chown=nodejs:nodejs /app/node_modules ./node_modules
COPY --from=installer --chown=nodejs:nodejs /app/apps/admin-server/package.json ./apps/admin-server/package.json
COPY --from=installer --chown=nodejs:nodejs /app/apps/admin-server/dist ./apps/admin-server/dist
COPY --from=installer --chown=nodejs:nodejs /app/apps/admin-server/node_modules ./apps/admin-server/node_modules
COPY --from=installer --chown=nodejs:nodejs /app/apps/admin-server/prisma ./apps/admin-server/prisma
COPY --from=installer --chown=nodejs:nodejs /app/packages ./packages


RUN echo '#!/bin/sh' > entrypoint.sh && \
    echo 'if [ -d "/secrets" ] && [ -f "/secrets/.env" ]; then' >> /app/apps/admin-server/entrypoint.sh && \
    echo '  cp /secrets/.env /app/apps/admin-server/.env' >> /app/apps/admin-server/entrypoint.sh && \
    echo '  echo "Loaded environment from mounted secret"' >> /app/apps/admin-server/entrypoint.sh && \
    echo 'fi' >> /app/apps/admin-server/entrypoint.sh && \
    echo 'exec node dist/main.js' >> /app/apps/admin-server/entrypoint.sh && \
    chmod +x /app/apps/admin-server/entrypoint.sh

USER nodejs

WORKDIR /app/packages/skeleton-db
RUN npx prisma generate

WORKDIR /app/apps/admin-server

RUN npx prisma generate
# mount secrets if present

# CMD node dist/main.js
CMD /app/apps/admin-server/entrypoint.sh
