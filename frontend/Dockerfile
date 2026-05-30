# Stage 1: Build production static files
FROM node:18-alpine AS builder

WORKDIR /app

# Copy dependency manifests
COPY package*.json ./

# Install packages
RUN npm ci --legacy-peer-deps || npm install

# Copy source code and configuration files
COPY . .

# Inject build environment arguments (defaults to local backend URL)
ARG VITE_API_BASE_URL=http://localhost:8000
ARG VITE_USE_MOCK=false
ENV VITE_API_BASE_URL=$VITE_API_BASE_URL
ENV VITE_USE_MOCK=$VITE_USE_MOCK

# Compile production bundle
RUN npm run build

# Stage 2: Serve static files with production NGINX server
FROM nginx:alpine

# Copy compiled files from builder stage
COPY --from=builder /app/dist /usr/share/nginx/html

# Apply SPA fallback Nginx config
COPY nginx.conf /etc/nginx/conf.d/default.conf

# Expose web server port
EXPOSE 80

# Run Nginx in background
CMD ["nginx", "-g", "daemon off;"]
