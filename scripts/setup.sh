#!/bin/bash

# Setup script for the enterprise application

# Update package list and install system dependencies
echo "Updating system packages..."
sudo apt-get update -y
sudo apt-get install -y build-essential curl

# Install Node.js and npm
curl -fsSL https://deb.nodesource.com/setup_16.x | sudo -E bash -
sudo apt-get install -y nodejs

# Install PostgreSQL client
sudo apt-get install -y postgresql-client

# Install AWS CLI
echo "Installing AWS CLI..."
curl "https://awscli.amazonaws.com/awscli-exe-linux-x86_64.zip" -o "awscliv2.zip"
unzip awscliv2.zip
sudo ./aws/install

# Set up environment variables
echo "Setting up environment variables..."
export NODE_ENV=development
export DATABASE_URL=postgresql://username:password@localhost:5432/enterprise_app
export AWS_ACCESS_KEY_ID=your-access-key-id
export AWS_SECRET_ACCESS_KEY=your-secret-access-key

# Install project dependencies
echo "Installing project dependencies..."
npm install

# Done
echo "Setup complete."