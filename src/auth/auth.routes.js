const express = require("express");
const router = express.Router();

const { register, login } = require("./auth.controller.js");
const registerValidator = require("./auth.validator.js");
const validate = require("../middlewares/validate.js");

router.post("/register", registerValidator, validate, register);

router.post("/login", login);

module.exports = router;
