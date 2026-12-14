const multer = require("multer");

const errorHandler = (err, req, res, next) => {
  if (res.headersSent) {
    return next(err);
  }

  let statusCode = err.statusCode || err.status;

  if (!Number.isInteger(statusCode) || statusCode < 400 || statusCode > 599) {
    statusCode = 500;
  }

  if (err instanceof multer.MulterError) {
    statusCode = 400;
  }

  if (statusCode >= 500) {
    console.error(err);
  }

  const message =
    statusCode >= 500
      ? "Internal server error"
      : err.message || "Request failed";

  return res.status(statusCode).json({
    success: false,
    message,
  });
};

module.exports = errorHandler;
