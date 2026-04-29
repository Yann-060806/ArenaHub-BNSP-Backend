const express = require("express");
const verifyToken = require("../middlewares/authMiddleware.js");
const { createBookingValidator } = require("./booking.validator.js");
const validate = require("../middlewares/validate.js");

const router = express.Router();

const {
  getAllBooking,
  getBookingById,
  createBooking,
  getBookingSaya,
  updateBooking,
  deleteBooking,
  completeBooking,
} = require("./booking.controller");

router.get("/", verifyToken(["admin"]), getAllBooking);

router.get("/cari/:id", verifyToken(["admin", "user"]), getBookingById);

router.get("/saya", verifyToken(["user"]), getBookingSaya);

router.post(
  "/tambah",
  verifyToken(["user"]),
  createBookingValidator,
  validate,
  createBooking,
);

router.patch("/ubah/:id/status", verifyToken(["admin","user"]), updateBooking);
router.patch("/ubah/:id/selesai", verifyToken(["admin"]), completeBooking);

router.delete("/hapus/:id", verifyToken(["admin"]), deleteBooking);

module.exports = router;
