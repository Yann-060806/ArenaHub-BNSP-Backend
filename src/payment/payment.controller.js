const midtransClient = require("midtrans-client");
const snap = require("../utils/midtrans"); 
const crypto = require("crypto");
const { Payment, Booking } = require("../db/models");
const { 
  createPayment, 
  updatePaymentStatus, 
  getMyPayments,     
  getAllPayments,    
  getPaymentById     
} = require("./payment.service");
const { resSukses, resGagal } = require("../helpers/payload.js");

const create = async (req, res) => {
  try {
    const booking = await Booking.findByPk(req.body.bookingId);
    if (!booking) return resGagal(res, 404, "Booking tidak ditemukan");
    if (Number(booking.userId) !== Number(req.user.id)) return resGagal(res, 403, "Bukan booking kamu");

    const orderId = `BOOKING-${booking.id}-${Date.now()}`;
    const parameter = {
      transaction_details: {
        order_id: orderId,
        gross_amount: Number(booking.total_harga),
      },
      item_details: [
        {
          id: booking.id,
          price: Number(booking.total_harga),
          quantity: 1,
          name: "Booking Lapangan",
        },
      ],
      customer_details: {
        first_name: req.user.name || "User",
      },
      callbacks: {
        finish: "http://localhost:5173/payment-finish",
        error: "http://localhost:5173/payment-finish",
        pending: "http://localhost:5173/payment-finish"
      }
    };

    const transaction = await snap.createTransaction(parameter);
    await createPayment({
      bookingId: booking.id,
      status: "pending",
      midtrans_order_id: orderId,
      midtrans_token: transaction.token,
    });

    return resSukses(res, 200, "Payment dibuat", {
      snapToken: transaction.token,
      redirect_url: transaction.redirect_url,
    });
  } catch (err) {
    return resGagal(res, 500, err.message);
  }
};

const callback = async (req, res) => {
  try {
    const data = req.body;
    const serverKey = process.env.MIDTRANS_SERVER_KEY;
    const hash = crypto.createHash("sha512")
      .update(data.order_id + data.status_code + data.gross_amount + serverKey)
      .digest("hex");

    if (hash !== data.signature_key) return res.status(401).json({ message: "Invalid signature" });

    const { order_id, transaction_status } = data;
    const payment = await Payment.findOne({ where: { midtrans_order_id: order_id } });
    if (!payment) return res.status(404).json({ message: "Payment not found" });

    let status = "pending";
    if (transaction_status === "settlement" || transaction_status === "capture") {
      status = "paid";
    } else if (["cancel", "expire", "deny"].includes(transaction_status)) {
      status = "failed";
    }
    await updatePaymentStatus(payment.id, status);
    return res.json({ message: "ok" });
  } catch (err) {
    return res.status(500).json({ message: err.message });
  }
};


const getMy = async (req, res) => {
  try {
    const data = await getMyPayments(req.user.id);
    return resSukses(res, 200, "Payment kamu", data);
  } catch (err) {
    return resGagal(res, 500, err.message);
  }
};

const getAll = async (req, res) => {
  try {
    const data = await getAllPayments();
    return resSukses(res, 200, "Semua payment", data);
  } catch (err) {
    return resGagal(res, 500, err.message);
  }
};

const getById = async (req, res) => {
  try {
    const data = await getPaymentById(req.params.id);
    if (!data) return resGagal(res, 404, "Not found");
    return resSukses(res, 200, "Detail payment", data);
  } catch (err) {
    return resGagal(res, 500, err.message);
  }
};

const updateStatus = async (req, res) => {
  try {
    const data = await updatePaymentStatus(req.params.id, req.body.status);
    return resSukses(res, 200, "Status updated", data);
  } catch (err) {
    return resGagal(res, 500, err.message);
  }
};

module.exports = { 
  create, 
  callback, 
  getMy, 
  getAll, 
  getById, 
  updateStatus 
};
