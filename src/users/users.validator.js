const { body } = require("express-validator");

const userValidator = [
  body("nama").notEmpty().withMessage("Nama wajib diisi").trim(),

  body("email")
    .notEmpty()
    .withMessage("Email wajib diisi")
    .isEmail()
    .withMessage("Format email salah"),

  body("password")
    .optional()
    .isLength({ min: 6 })
    .withMessage("Password minimal 6 karakter"),

  body("provinsi_id").notEmpty().withMessage("Provinsi tidak boleh kosong"),

  body("kota_id").notEmpty().withMessage("Kota tidak boleh kosong"),

  body("kecamatan_id").notEmpty().withMessage("Kecamatan tidak boleh kosong"),
];

module.exports = userValidator;
