# syntax=docker/dockerfile:1

# ==============================================================================
# المرحلة 1: تثبيت الحزم وبناء تطبيق FANAN | فنّان للإنتاج
# ==============================================================================
FROM node:22-bookworm-slim AS builder

WORKDIR /app

RUN apt-get update -y \
  && apt-get install -y --no-install-recommends ca-certificates openssl \
  && rm -rf /var/lib/apt/lists/*

COPY package.json package-lock.json ./

# تثبيت كافة الاعتماديات بما فيها أدوات البناء (TypeScript / Tailwind / PostCSS)
RUN npm ci --include=dev

COPY . .

ENV NODE_ENV=production
ENV NEXT_TELEMETRY_DISABLED=1
ENV NEXT_PUBLIC_APP_NAME="FANAN | فنّان"
ENV NEXT_PUBLIC_DEFAULT_LOCALE=ar
ENV NEXT_PUBLIC_DEFAULT_CURRENCY=YER

RUN npm run build

# تقليص الحزم للإبقاء على اعتماديات الإنتاج فقط
RUN npm prune --omit=dev

# ==============================================================================
# المرحلة 2: بيئة التشغيل الإنتاجية الآمنة المتوافقة مع Render
# ==============================================================================
FROM node:22-bookworm-slim AS runner

WORKDIR /app

RUN apt-get update -y \
  && apt-get install -y --no-install-recommends ca-certificates openssl \
  && rm -rf /var/lib/apt/lists/*

ENV NODE_ENV=production
ENV NEXT_TELEMETRY_DISABLED=1
ENV PORT=10000
ENV HOSTNAME=0.0.0.0
ENV NEXT_PUBLIC_APP_NAME="FANAN | فنّان"
ENV NEXT_PUBLIC_DEFAULT_LOCALE=ar
ENV NEXT_PUBLIC_DEFAULT_CURRENCY=YER
ENV PLATFORM_DEFAULT_CURRENCY=YER
ENV PLATFORM_DEFAULT_COMMISSION_PERCENT=10
ENV PLATFORM_HOLD_EXPIRY_MINUTES=120

COPY --from=builder --chown=node:node /app/package.json ./package.json
COPY --from=builder --chown=node:node /app/package-lock.json ./package-lock.json
COPY --from=builder --chown=node:node /app/next.config.mjs ./next.config.mjs
COPY --from=builder --chown=node:node /app/public ./public
COPY --from=builder --chown=node:node /app/.next ./.next
COPY --from=builder --chown=node:node /app/node_modules ./node_modules

USER node

EXPOSE 10000

CMD ["npm", "run", "start"]
