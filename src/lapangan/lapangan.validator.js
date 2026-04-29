const { body } = require("express-validator");

const lapanganValidator = [
  body("nama_lapangan").notEmpty().withMessage("Nama lapangan wajib diisi"),

  body("provinsi_id").notEmpty().withMessage("Provinsi wajib diisi"),

  body("kota_id").notEmpty().withMessage("Kota wajib diisi"),

  body("kecamatan_id").notEmpty().withMessage("Kecamatan wajib diisi"),
  body("alamat").notEmpty().withMessage("Alamat Wajib diisi"),

  body("harga")
    .notEmpty()
    .withMessage("Harga wajib diisi")
    .bail()
    .isNumeric()
    .withMessage("Harga harus angka"),
];

module.exports = {
  lapanganValidator,
};
