const { body } = require("express-validator");
const { ambilEmail } = require("./auth.service.js");

const isEmailExist = async (email) => {
  const user = await ambilEmail(email);

  if (user) {
    throw new Error("Email sudah terdaftar");
  }
};

const registerValidator = [
  body("nama").notEmpty().withMessage("Nama wajib diisi").trim(),

  body("email")
    .notEmpty()
    .withMessage("Email wajib diisi")
    .isEmail()
    .withMessage("Email tidak valid")
    .bail()
    .custom(isEmailExist),

  body("password")
    .notEmpty()
    .withMessage("Password wajib diisi")
    .isLength({ min: 6 })
    .withMessage("Password minimal 6 karakter"),

  body("confirm_password")
    .notEmpty()
    .withMessage("Konfirmasi password wajib diisi")
    .custom((value, { req }) => {
      if (value !== req.body.password) {
        throw new Error("Konfirmasi password tidak sama");
      }
      return true;
    }),

  body("provinsi_id").notEmpty().withMessage("Provinsi wajib diisi"),

  body("kota_id").notEmpty().withMessage("Kota wajib diisi"),

  body("kecamatan_id").notEmpty().withMessage("Kecamatan wajib diisi"),
];

module.exports = registerValidator;
