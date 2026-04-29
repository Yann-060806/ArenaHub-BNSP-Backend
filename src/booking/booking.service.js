const { Booking } = require("../db/models/index.js");

const tampilSemuaBooking = async () => {
  return await Booking.findAll();
};

const tampilBookingById = async (id) => {
  return await Booking.findByPk(id);
};

const tambahBooking = async (body) => {
  return await Booking.create(body);
};

const ubahBooking = async (id, body) => {
  const data = await Booking.findByPk(id);
  await data.update(body);
  return data;
};

const hapusBooking = async (id) => {
  const data = await Booking.findByPk(id);
  await data.destroy();
  return data;
};

module.exports = {
  tampilSemuaBooking,
  tampilBookingById,
  tambahBooking,
  ubahBooking,
  hapusBooking,
};
