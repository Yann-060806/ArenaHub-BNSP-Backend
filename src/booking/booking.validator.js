const { body } = require("express-validator");

const createBookingValidator = [
  body("lapanganId").notEmpty().withMessage("Lapangan ID wajib diisi").isInt(),

  body("tanggal").notEmpty().withMessage("Tanggal wajib diisi").isISO8601(),

  body("jam_mulai")
    .notEmpty()
    .withMessage("Jam mulai wajib diisi")
    .matches(/^([01]\d|2[0-3]):([0-5]\d)$/),

  body("jam_selesai")
    .notEmpty()
    .withMessage("Jam selesai wajib diisi")
    .matches(/^([01]\d|2[0-3]):([0-5]\d)$/)
    .custom((value, { req }) => {
      if (value <= req.body.jam_mulai) {
        throw new Error("Jam selesai harus lebih besar dari jam mulai");
      }
      return true;
    }),

  body("total_harga")
    .notEmpty()
    .withMessage("Total bayar wajib diisi")
    .bail()
    .isInt()
    .withMessage("Total bayar harus angka"),
];

module.exports = { createBookingValidator };
