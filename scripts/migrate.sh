#!/bin/bash

# Database migration script for the enterprise application

# Run database migrations
echo "Applying database migrations..."
npx sequelize-cli db:migrate

# Done
echo "Database migrations complete."