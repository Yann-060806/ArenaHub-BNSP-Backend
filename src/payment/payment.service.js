const { Payment, Booking } = require("../db/models");

const createPayment = async (data) => {
  const existing = await Payment.findOne({
    where: { bookingId: data.bookingId },
  });
  if (existing) return existing;
  return await Payment.create(data);
};

const getAllPayments = async () => {
  return await Payment.findAll({
    include: [{ model: Booking, as: "booking" }],
    order: [["createdAt", "DESC"]],
  });
};

const getPaymentById = async (id) => {
  return await Payment.findByPk(id, {
    include: [{ model: Booking, as: "booking" }],
  });
};

const getMyPayments = async (userId) => {
  return await Payment.findAll({
    include: [
      {
        model: Booking,
        as: "booking",
        where: { userId },
      },
    ],
    order: [["createdAt", "DESC"]],
  });
};

const updatePaymentStatus = async (id, status) => {
  const payment = await Payment.findByPk(id);
  if (!payment) return null;

  payment.status = status;
  await payment.save();

  if (status === "paid") {
    await Booking.update(
      { status: "dibayar" },
      { where: { id: payment.bookingId } }
    );
  } else if (status === "failed") {
    await Booking.update(
      { status: "gagal" },
      { where: { id: payment.bookingId } }
    );
  }

  return payment;
};

module.exports = {
  createPayment,
  getAllPayments,
  getPaymentById,
  getMyPayments,
  updatePaymentStatus,
};
