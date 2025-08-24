#!/bin/bash

# Deployment script for the enterprise application

# Build the application
echo "Building application..."
./scripts/build.sh

# Deploy to AWS S3
echo "Deploying to AWS S3..."
aws s3 sync ./build s3://your-s3-bucket-name --delete

# Deploy to AWS EC2 using SSH
EC2_USER=ec2-user
EC2_HOST=your-ec2-instance-public-dns
PEM_KEY_PATH=path/to/your-key.pem

# Copy build to EC2 instance
scp -i $PEM_KEY_PATH -r ./build $EC2_USER@$EC2_HOST:/var/www/enterprise_app

# Restart application on EC2
ssh -i $PEM_KEY_PATH $EC2_USER@$EC2_HOST 'pm2 restart all'

# Done
echo "Deployment complete."