const express = require("express");
const router = express.Router();

const controller = require("./payment.controller");
const verifyToken = require("../middlewares/authMiddleware.js");

router.post("/booking-snap", verifyToken(["user"]), controller.create);

router.post("/callback", controller.callback);

router.get("/my", verifyToken(["user"]), controller.getMy);

router.get("/", verifyToken(["admin"]), controller.getAll);

router.get("/cari/:id", verifyToken(["admin", "user"]), controller.getById);

router.patch(
  "/ubah/:id/status",
  verifyToken(["admin", "user"]),
  controller.updateStatus
);

module.exports = router;