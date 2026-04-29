const express = require("express");
const router = express.Router();

const userValidator = require("./users.validator.js");
const validate = require("../middlewares/validate.js");
const verifyToken = require("../middlewares/authMiddleware.js");

const {
  getAllUser,
  getUserById,
  createUser,
  updateUser,
  deleteUser,
} = require("./users.controller.js");

router.get("/", verifyToken(["admin"]), getAllUser);

router.get("/cari/:id", verifyToken(["admin"]), getUserById);

router.post("/tambah", userValidator, validate, createUser);

router.patch(
  "/ubah/:id",
  verifyToken(["admin", "user"]),
  userValidator,
  validate,
  updateUser,
);

router.delete("/hapus/:id", verifyToken(["admin"]), deleteUser);

module.exports = router;
