#!/bin/bash

# Build script for the enterprise application

# Build frontend assets
echo "Building frontend assets..."
npm run build:frontend

# Build backend assets
echo "Building backend assets..."
npm run build:backend

# Done
echo "Build complete."