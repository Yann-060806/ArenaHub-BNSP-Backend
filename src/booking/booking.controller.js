const {
  tampilSemuaBooking,
  tampilBookingById,
  tambahBooking,
  ubahBooking,
  hapusBooking,
} = require("./booking.service.js");

const { Booking, Lapangan, Payment } = require("../db/models/index.js");

const { resSukses, resGagal } = require("../helpers/payload.js");

const getAllBooking = async (req, res) => {
  try {
    const data = await tampilSemuaBooking();
    return resSukses(res, 200, "Data Booking", data);
  } catch (error) {
    return resGagal(res, 500, error.message);
  }
};

const getBookingById = async (req, res) => {
  try {
    const data = await tampilBookingById(req.params.id);
    if (!data) return resGagal(res, 404, "Booking tidak ditemukan");
    return resSukses(res, 200, "Data Booking By Id", data);
  } catch (error) {
    return resGagal(res, 500, error.message);
  }
};

const getBookingSaya = async (req, res) => {
  try {
    const userId = req.user.id;
    const data = await Booking.findAll({
      where: { userId },
      include: [{ model: Lapangan, as: "lapangan" }],
    });

    const result = data.map((item) => {
      const json = item.toJSON();
      return {
        ...json,
        lapangan: json.lapangan
          ? {
              ...json.lapangan,
              url: json.lapangan.foto
                ? `${req.protocol}://${req.get("host")}/uploads/${json.lapangan.foto}`
                : null,
            }
          : null,
      };
    });

    return res.json({ status: "success", data: result });
  } catch (error) {
    return res.status(500).json({ status: "error", message: error.message });
  }
};

const createBooking = async (req, res) => {
  try {
    const { lapanganId, tanggal, jam_mulai, jam_selesai, total_harga } = req.body;
    if (!total_harga) return resGagal(res, 400, "Total bayar wajib diisi");

    const data = await tambahBooking({
      userId: req.user.id,
      lapanganId,
      tanggal,
      jam_mulai,
      jam_selesai,
      total_harga,
      status: "menunggu",
    });

    return resSukses(res, 201, "Booking berhasil dibuat", data);
  } catch (error) {
    return resGagal(res, 500, error.message);
  }
};

const updateBooking = async (req, res) => {
  try {
    const id = req.params.id;
    const { status } = req.body;

    const booking = await tampilBookingById(id);
    if (!booking) {
      return resGagal(res, 404, "Booking tidak ditemukan");
    }

    const data = await ubahBooking(id, { status });

    if (status === "dibayar") {
      await Payment.update(
        { status: "paid" }, 
        { where: { bookingId: id } }
      );
    } else if (status === "gagal") {
      await Payment.update(
        { status: "failed" }, 
        { where: { bookingId: id } }
      );
    }

    return resSukses(res, 200, "Status booking dan payment berhasil diupdate", data);
  } catch (error) {
    return resGagal(res, 500, error.message);
  }
};

const completeBooking = async (req, res) => {
  try {
    const id = req.params.id;
    const booking = await tampilBookingById(id);
    if (!booking) return resGagal(res, 404, "Booking tidak ditemukan");
    if (booking.status !== "disetujui" && booking.status !== "dibayar") {
      return resGagal(res, 400, "Booking harus disetujui atau dibayar terlebih dahulu");
    }
    const data = await ubahBooking(id, { status: "selesai" });
    return resSukses(res, 200, "Booking selesai", data);
  } catch (error) {
    return resGagal(res, 500, error.message);
  }
};

const deleteBooking = async (req, res) => {
  try {
    const id = req.params.id;
    const booking = await tampilBookingById(id);
    if (!booking) return resGagal(res, 404, "Booking tidak ditemukan");
    await hapusBooking(id);
    return resSukses(res, 200, "Booking berhasil dihapus");
  } catch (error) {
    return resGagal(res, 500, error.message);
  }
};

module.exports = {
  getAllBooking,
  getBookingById,
  createBooking,
  getBookingSaya,
  updateBooking,
  deleteBooking,
  completeBooking,
};
