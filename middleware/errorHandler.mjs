const errorHandler = (err, req, res, next) => {
  console.error('Error:', err);

  // Default error
  let message = 'Internal Server Error';
  let status = 500;

  // Handle specific error types
  if (err.code === '23505') {
    message = 'Duplicate entry';
    status = 400;
  } else if (err.code === '23503') {
    message = 'Foreign key constraint violation';
    status = 400;
  } else if (err.code === '23502') {
    message = 'Required field missing';
    status = 400;
  } else if (err.message && err.message.includes('Invalid')) {
    message = err.message;
    status = 400;
  }

  res.status(status).json({ message });
};

export default errorHandler;
