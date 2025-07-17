FROM node:22-alpine AS base
 
ENV PNPM_HOME="/root/.local/share/pnpm"
ENV PATH="${PATH}:${PNPM_HOME}"

RUN corepack enable pnpm


FROM base AS builder

RUN apk update
RUN apk add --no-cache libc6-compat
# Set working directory
WORKDIR /app

# Replace <your-major-version> with the major version installed in your repository. For example:
# RUN pnpm global add turbo@^2
RUN pnpm add -g turbo@^2
COPY . .
 
ARG NEXT_PUBLIC_ADMIN_BACKEND_BASE_URL
ENV NEXT_PUBLIC_ADMIN_BACKEND_BASE_URL=${NEXT_PUBLIC_ADMIN_BACKEND_BASE_URL}

ARG SSR_ADMIN_BACKEND_BASE_URL
ENV SSR_ADMIN_BACKEND_BASE_URL=${SSR_ADMIN_BACKEND_BASE_URL}
# Generate a partial monorepo with a pruned lockfile for a target workspace.
# Assuming "admin-client" is the name entered in the project's package.json: { name: "admin-client" }
RUN turbo prune admin-client --docker
 
# Add lockfile and package.json's of isolated subworkspace
FROM base AS installer

RUN apk update
RUN apk add --no-cache libc6-compat
WORKDIR /app
 
# First install the dependencies (as they change less often)
COPY --from=builder /app/out/json/ .
RUN pnpm install --frozen-lockfile

# Build the project
COPY --from=builder /app/out/full/ .

ARG SSR_ADMIN_BACKEND_BASE_URL
ENV SSR_ADMIN_BACKEND_BASE_URL=${SSR_ADMIN_BACKEND_BASE_URL}

ARG NEXT_PUBLIC_ADMIN_BACKEND_BASE_URL
ENV NEXT_PUBLIC_ADMIN_BACKEND_BASE_URL=${NEXT_PUBLIC_ADMIN_BACKEND_BASE_URL}

RUN NEXT_PUBLIC_ADMIN_BACKEND_BASE_URL=${NEXT_PUBLIC_ADMIN_BACKEND_BASE_URL} pnpm turbo run build
 
FROM base AS runner

WORKDIR /app

# Don't run production as root
RUN addgroup --system --gid 1001 nodejs
RUN adduser --system --uid 1001 nextjs

# Automatically leverage output traces to reduce image size
# https://nextjs.org/docs/advanced-features/output-file-tracing
COPY --from=installer --chown=nextjs:nodejs /app/apps/admin-client/.next/standalone ./
COPY --from=installer --chown=nextjs:nodejs /app/apps/admin-client/.next/static ./apps/admin-client/.next/static
COPY --from=installer --chown=nextjs:nodejs /app/apps/admin-client/public ./apps/admin-client/public

USER nextjs

WORKDIR /app/apps/admin-client

ARG SSR_ADMIN_BACKEND_BASE_URL
ENV SSR_ADMIN_BACKEND_BASE_URL=${SSR_ADMIN_BACKEND_BASE_URL}

ARG NEXT_PUBLIC_ADMIN_BACKEND_BASE_URL
ENV NEXT_PUBLIC_ADMIN_BACKEND_BASE_URL=${NEXT_PUBLIC_ADMIN_BACKEND_BASE_URL}

CMD node server.js