#!/bin/bash

# Database seeding script for the enterprise application

# Seed the database with initial data
echo "Seeding database..."
npx sequelize-cli db:seed:all

# Done
echo "Database seeding complete."