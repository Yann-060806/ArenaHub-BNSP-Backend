const express = require("express");
const routeAuth = require("./auth/auth.routes.js");
const routeUser = require("./users/users.routes.js");
const routeLapangan = require("./lapangan/lapangan.routes.js");
const routeBooking = require("./booking/booking.routes.js");
const routePayment = require("./payment/payment.routes.js");
const cors = require("cors");

const app = express();
const PORT = 5029;

app.use(
  cors()
);

app.use(express.urlencoded({ extended: true })); //Ini kalu mau nambahin data lewat form.  Note: belajar multer, fs
app.use(express.json()); //Ini kalau mau lewat row body

app.use("/uploads", express.static("uploads"));

app.use("/api/auth", routeAuth);
app.use("/api/users", routeUser);
app.use("/api/lapangan", routeLapangan);
app.use("/api/booking", routeBooking);
app.use("/api/payment", routePayment);

app.listen(PORT, () => {
  console.log("Server berjalann..");
});
