# Build stage
FROM node:20-alpine AS builder

WORKDIR /app

COPY package.json package-lock.json ./
# Retries and longer timeouts to handle transient network errors (e.g. ECONNRESET)
RUN npm config set fetch-retries 5 && \
    npm config set fetch-retry-mintimeout 20000 && \
    npm config set fetch-retry-maxtimeout 120000 && \
    (npm ci || (echo "Retrying npm ci in 10s..." && sleep 10 && npm ci) || (echo "Retrying npm ci in 20s..." && sleep 20 && npm ci))

COPY . .
# Build for root path so the app works when served at /
RUN npx tsc && npx vite build --base /

# Production stage
FROM nginx:alpine

COPY --from=builder /app/dist /usr/share/nginx/html
COPY nginx.conf /etc/nginx/conf.d/default.conf

EXPOSE 80

CMD ["nginx", "-g", "daemon off;"]
