// Global error handler middleware
export const errorHandler = (err, req, res, next) => {
  // Log the error for debugging
  console.error('Error occurred:');
  console.error('Message:', err.message);
  console.error('Stack:', err.stack);

  // Handle validation errors
  if (err.name === 'ValidationError') {
    return res.status(400).json({
      error: 'Validation Error',
      details: err.message
    });
  }

  // Handle JWT errors
  if (err.name === 'JsonWebTokenError') {
    return res.status(401).json({
      error: 'Invalid token'
    });
  }

  // Handle expired token
  if (err.name === 'TokenExpiredError') {
    return res.status(401).json({
      error: 'Token expired'
    });
  }

  // Handle Prisma errors
  if (err.code === 'P2002') {
    return res.status(400).json({
      error: 'A record with this value already exists'
    });
  }

  if (err.code === 'P2025') {
    return res.status(404).json({
      error: 'Record not found'
    });
  }

  // Default error response
  const statusCode = err.status || 500;
  res.status(statusCode).json({
    error: err.message || 'Internal server error'
  });
};
