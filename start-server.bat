@echo off
echo Starting HealthMate Backend Server...
echo.

REM Check if .env file exists
if not exist ".env" (
    echo Creating .env file...
    echo # Server Configuration > .env
    echo PORT=5000 >> .env
    echo NODE_ENV=development >> .env
    echo. >> .env
    echo # Database Configuration >> .env
    echo MONGODB_URI=mongodb://localhost:27017/aiHealth >> .env
    echo. >> .env
    echo # JWT Configuration >> .env
    echo JWT_SECRET=your-super-secret-jwt-key-here-make-it-long-and-random >> .env
    echo JWT_EXPIRE=7d >> .env
    echo. >> .env
    echo # Frontend Configuration >> .env
    echo FRONTEND_URI=http://localhost:5173 >> .env
    echo. >> .env
    echo # Cloudinary Configuration >> .env
    echo CLOUDINARY_CLOUD_NAME=your-cloudinary-cloud-name >> .env
    echo CLOUDINARY_API_KEY=your-cloudinary-api-key >> .env
    echo CLOUDINARY_API_SECRET=your-cloudinary-api-secret >> .env
    echo .env file created successfully!
    echo.
)

echo Installing dependencies...
call npm install

echo.
echo Starting server...
echo Make sure MongoDB is running on your system!
echo Server will start on http://localhost:5000
echo.
call npm run dev
