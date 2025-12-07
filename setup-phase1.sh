#!/bin/bash
# Phase 1 Setup Script - Run this to set up the project

set -e

echo "🔧 Setting up Swagger AI Agent Phase 1..."

# Clean up old installations
echo "📦 Cleaning previous installations..."
if [ -d "node_modules" ]; then
  rm -rf node_modules
fi
if [ -f "package-lock.json" ]; then
  rm -f package-lock.json
fi

# Install dependencies
echo "📥 Installing dependencies..."
npm install

# Build TypeScript
echo "🔨 Building TypeScript..."
npm run build

# Run tests
echo "✅ Running tests..."
npm test

echo ""
echo "✨ Phase 1 Setup Complete!"
echo ""
echo "📝 Next steps:"
echo "   npm run dev     - Start development server (http://localhost:3000)"
echo "   curl http://localhost:3000/health  - Test health endpoint"
