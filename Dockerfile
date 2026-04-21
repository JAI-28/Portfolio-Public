# ---------- 1. Install dependencies ----------
FROM node:20-alpine AS deps
WORKDIR /app

# Install required libs (optional but safer for some packages)
RUN apk add --no-cache libc6-compat

COPY package.json package-lock.json ./  
RUN npm ci

# ---------- 2. Build the app ----------
FROM node:20-alpine AS builder
WORKDIR /app

ENV NODE_ENV=production

COPY --from=deps /app/node_modules ./node_modules
COPY . .

RUN npm run build

# ---------- 3. Create minimal runtime image ----------
FROM node:20-alpine AS runner
WORKDIR /app

ENV NODE_ENV=production

# Create non-root user (best practice)
RUN addgroup -S nextjs && adduser -S nextjs -G nextjs

# Copy only required files from standalone output
COPY --from=builder /app/.next/standalone ./
COPY --from=builder /app/.next/static ./.next/static
COPY --from=builder /app/public ./public

# Set permissions
RUN chown -R nextjs:nextjs /app
USER nextjs

EXPOSE 3000

CMD ["node", "server.js"]