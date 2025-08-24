export class AppError extends Error {
  constructor(message, statusCode) {
    super(message);
    this.statusCode = statusCode;
    this.isOperational = true;
    Error.captureStackTrace(this, this.constructor);
  }
}

export const errorHandler = (err, req, res, next) => {
  if (!err.isOperational) {
    console.error('Unexpected error:', err);
  }
  res.status(err.statusCode || 500).json({
    message: err.message || 'Internal Server Error'
  });
};
