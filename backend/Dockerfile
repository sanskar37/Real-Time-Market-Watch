# Build stage
FROM node:22-alpine AS build

WORKDIR /app

COPY package*.json ./
COPY backend/package*.json ./backend/
COPY frontend/package*.json ./frontend/

RUN npm ci

COPY . .

RUN npm run build -w backend

# Production stage
FROM node:22-alpine AS production

WORKDIR /app

ENV NODE_ENV=production

# Copy workspace manifests and lockfile
COPY package.json package-lock.json ./
COPY backend/package.json ./backend/package.json
COPY frontend/package.json ./frontend/package.json

# Install only backend production dependencies
RUN npm ci --omit=dev --workspace=@market-watch/backend

# Copy compiled backend
COPY --from=build /app/backend/dist ./backend/dist

EXPOSE 3000

CMD ["npm", "run", "start", "-w", "backend"]
