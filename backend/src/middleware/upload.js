const path = require("path");
const multer = require("multer");

const storage = multer.diskStorage({
  destination(req, file, cb) {
    cb(null, path.join(__dirname, "..", "..", "uploads"));
  },
  filename(req, file, cb) {
    const extension = path.extname(file.originalname);
    const name = path.basename(file.originalname, extension).replace(/[^a-z0-9]/gi, "-").toLowerCase();
    cb(null, `${name}-${Date.now()}${extension}`);
  },
});

const upload = multer({
  storage,
  limits: {
    fileSize: 5 * 1024 * 1024,
  },
});

module.exports = upload;
