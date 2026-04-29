const { validationResult } = require("express-validator");
const { resGagal } = require("../helpers/payload.js");
const fs = require("fs");
const path = require("path");

const validate = (req, res, next) => {
  const errors = validationResult(req);

  if (!errors.isEmpty()) {
    if (req.file) {
      const filePath = path.join(__dirname, "../uploads", req.file.filename);

      if (fs.existsSync(filePath)) {
        fs.unlinkSync(filePath);
      }
    }

    const formattedErrors = errors.array().map((err) => ({
      field: err.path,
      message: err.msg,
    }));

    return resGagal(res, 400, "Terjadi kesalahan", formattedErrors);
  }

  next();
};

module.exports = validate;
