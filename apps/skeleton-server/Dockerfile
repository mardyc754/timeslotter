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
RUN turbo prune skeleton-server --docker

 
FROM base AS installer
WORKDIR /app
 
COPY .gitignore .gitignore
COPY --from=builder /app/out/json/ .
COPY --from=builder /app/out/pnpm-lock.yaml ./pnpm-lock.yaml
COPY --from=builder /app/out/pnpm-workspace.yaml ./pnpm-workspace.yaml
COPY --from=builder /app/out/full/ .
 
RUN pnpm install --frozen-lockfile
COPY turbo.json turbo.json

RUN npx prisma generate --schema apps/skeleton-server/prisma/schema.prisma
RUN turbo run build --filter=skeleton-server...
 
FROM node:22-alpine AS runner
WORKDIR /app
 
RUN apk add --no-cache openssl && \
addgroup --system --gid 1001 nodejs && \
adduser --system --uid 1001 nodejs

COPY --from=installer --chown=nodejs:nodejs /app/package.json ./package.json
COPY --from=installer --chown=nodejs:nodejs /app/node_modules ./node_modules
COPY --from=installer --chown=nodejs:nodejs /app/apps/skeleton-server/package.json ./apps/skeleton-server/package.json
COPY --from=installer --chown=nodejs:nodejs /app/apps/admin-server/entrypoint.sh ./apps/skeleton-server/entrypoint.sh
COPY --from=installer --chown=nodejs:nodejs /app/apps/skeleton-server/dist ./apps/skeleton-server/dist
COPY --from=installer --chown=nodejs:nodejs /app/apps/skeleton-server/node_modules ./apps/skeleton-server/node_modules
COPY --from=installer --chown=nodejs:nodejs /app/apps/skeleton-server/prisma ./apps/skeleton-server/prisma
COPY --from=installer --chown=nodejs:nodejs /app/packages ./packages

# RUN echo '#!/bin/sh' > entrypoint.sh && \
#     echo 'if [ -d "/secrets" ] && [ -f "/secrets/.env" ]; then' >> /app/apps/skeleton-server/entrypoint.sh && \
#     echo '  cp /secrets/.env /app/apps/skeleton-server/.env' >> /app/apps/skeleton-server/entrypoint.sh && \
#     echo '  echo "Loaded environment from mounted secret"' >> /app/apps/skeleton-server/entrypoint.sh && \
#     echo 'fi' >> /app/apps/skeleton-server/entrypoint.sh && \
#     echo 'exec node dist/main.js' >> /app/apps/skeleton-server/entrypoint.sh && \
#     chmod +x /app/apps/skeleton-server/entrypoint.sh

USER nodejs

WORKDIR /app/apps/skeleton-server

# RUN npx prisma generate

# CMD node dist/main.js
CMD /app/apps/skeleton-server/entrypoint.sh
