export const errorMiddleware = (err, req, res, next) => {
    err.message = err.message || 'Internal Server Error';
    err.statusCode = err.statusCode || 500;

    // Mongoose duplicate key error
    if (err.code === 11000) {
        const field = Object.keys(err.keyValue)[0];
        err.message = `${field} already exists`;
        err.statusCode = 400;
    }

    // Mongoose validation error
    if (err.name === 'ValidationError') {
        const errors = Object.values(err.errors).map(val => val.message);
        err.message = errors.join(', ');
        err.statusCode = 400;
    }

    // JWT errors
    if (err.name === 'JsonWebTokenError') {
        err.message = 'JSON Web Token is invalid';
        err.statusCode = 400;
    }

    if (err.name === 'TokenExpiredError') {
        err.message = 'JSON Web Token has expired';
        err.statusCode = 400;
    }

    res.status(err.statusCode).json({
        success: false,
        message: err.message
    });
};