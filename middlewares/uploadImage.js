const multer = require("multer");

const storage = multer.memoryStorage();

module.exports = multer({
  storage,
  limits: {
    fileSize: 5 * 1024 * 1024,
  },
  fileFilter: (req, file, callback) => {
    if (file.mimetype.startsWith("image/")) {
      callback(null, true);
    } else {
      const error = new Error("Only image files are allowed");
      error.statusCode = 400;
      return callback(error);
    }
  },
});
