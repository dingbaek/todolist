FROM node:20-alpine

# Install OpenSSL, which is required by Prisma and tzdata for TZ env var
RUN apk add --no-cache libc6-compat openssl tzdata

WORKDIR /app

# Configure npm registry to use mirror for faster/stable downloads in China
RUN npm config set registry https://registry.npmmirror.com

# Install dependencies based on the preferred package manager
COPY package.json package-lock.json* ./
RUN npm install

# Copy the rest of the application code
COPY . .

EXPOSE 3000

ENV PORT=3000
ENV HOSTNAME="0.0.0.0"

CMD ["npm", "run", "dev"]
