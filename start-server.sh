#!/bin/bash

echo "Starting HealthMate Backend Server..."
echo

# Check if .env file exists
if [ ! -f ".env" ]; then
    echo "Creating .env file..."
    cat > .env << EOF
# Server Configuration
PORT=5000
NODE_ENV=development

# Database Configuration
MONGODB_URI=mongodb://localhost:27017/aiHealth

# JWT Configuration
JWT_SECRET=your-super-secret-jwt-key-here-make-it-long-and-random
JWT_EXPIRE=7d

# Frontend Configuration
FRONTEND_URI=http://localhost:5173

# Cloudinary Configuration (for file uploads)
CLOUDINARY_CLOUD_NAME=your-cloudinary-cloud-name
CLOUDINARY_API_KEY=your-cloudinary-api-key
CLOUDINARY_API_SECRET=your-cloudinary-api-secret
EOF
    echo ".env file created successfully!"
    echo
fi

echo "Installing dependencies..."
npm install

echo
echo "Starting server..."
echo "Make sure MongoDB is running on your system!"
echo "Server will start on http://localhost:5000"
echo
npm run dev
