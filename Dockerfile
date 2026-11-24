# Aşama 1: Bağımlılıkların Kurulumu
FROM node:26-alpine AS deps
RUN apk add --no-cache libc6-compat
WORKDIR /app
COPY package.json package-lock.json ./
# Cache optimizasyonu: Sadece bağımlılık dosyaları değiştiğinde çalışır
RUN npm ci

# Aşama 2: Builder
FROM node:26-alpine AS builder
WORKDIR /app
COPY --from=deps /app/node_modules ./node_modules
COPY . .
ENV NEXT_TELEMETRY_DISABLED 1
# Standalone modu açık olduğu için sadece gerekli dosyaları bundle'lar
RUN npm run build

# Aşama 3: Runner (Ultra Hafif)
FROM node:26-alpine AS runner
WORKDIR /app

ENV NODE_ENV production
ENV NEXT_TELEMETRY_DISABLED 1
ENV PORT 3030
ENV HOSTNAME "0.0.0.0"

RUN addgroup --system --gid 1001 nodejs
RUN adduser --system --uid 1001 nextjs

# Statik ve public klasörleri
COPY --from=builder --chown=nextjs:nodejs /app/public ./public

# SADECE standalone klasörünü kopyalıyoruz, devasa node_modules yerine!
# Bu işlem kopyalama süresini dakikalardan saniyelere, imaj boyutunu GB'lardan ~150MB'a düşürür.
COPY --from=builder --chown=nextjs:nodejs /app/.next/standalone ./
COPY --from=builder --chown=nextjs:nodejs /app/.next/static ./.next/static

# Opsiyonel: Eger ortam env dosyaları kopyalanacaksa
COPY --from=builder /app/.env* ./

USER nextjs

EXPOSE 3030

# Standalone mode next start yerine doğrudan server.js kullanır. NPM aradan çıkar (Daha az RAM, süper hızlı boot).
CMD ["node", "server.js"]
