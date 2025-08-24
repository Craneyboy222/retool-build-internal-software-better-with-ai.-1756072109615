#!/bin/bash

# Test script for the enterprise application

# Run backend tests
echo "Running backend tests..."
npm run test:backend

# Run frontend tests
echo "Running frontend tests..."
npm run test:frontend

# Done
echo "Testing complete."