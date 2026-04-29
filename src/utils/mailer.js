const nodemailer = require("nodemailer");

const transporter = nodemailer.createTransport({
  service: "gmail",
  auth: {
    user: "hanzhalahzulyan@gmail.com",
    pass: "ocir ejfi mkzs jeqz",
  },
});

module.exports = transporter;
