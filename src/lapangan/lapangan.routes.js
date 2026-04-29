const express = require("express");
const uploadFoto = require("../middlewares/uploadMiddleware.js");
const { lapanganValidator } = require("./lapangan.validator.js");
const validate = require("../middlewares/validate.js");

const router = express.Router();

const {
  getAllLapangan,
  getLapanganById,
  createLapangan,
  updateLapangan,
  deleteLapangan,
} = require("./lapangan.controller.js");

router.get("/", getAllLapangan);
router.get("/cari/:id", getLapanganById);

router.post("/tambah", uploadFoto, lapanganValidator, validate, createLapangan);

router.patch(
  "/ubah/:id",
  uploadFoto,
  lapanganValidator,
  validate,
  updateLapangan,
);

router.delete("/hapus/:id", deleteLapangan);

module.exports = router;
