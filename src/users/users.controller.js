const bcrypt = require("bcrypt");

const {
  tampilSemuaUser,
  tampilUserById,
  tambahUser,
  ubahUser,
  hapusUser,
} = require("./users.service.js");

const transporter = require("../utils/mailer");
const { resSukses, resGagal } = require("../helpers/payload.js");

const getAllUser = async (req, res) => {
  try {
    const data = await tampilSemuaUser();
    return resSukses(res, 200, "Data User", data);
  } catch (error) {
    return resGagal(res, 500, error.message);
  }
};

const getUserById = async (req, res) => {
  try {
    const data = await tampilUserById(req.params.id);

    if (!data) {
      return resGagal(res, 404, "User tidak ditemukan");
    }

    return resSukses(res, 200, "Data User By Id", data);
  } catch (error) {
    return resGagal(res, 500, error.message);
  }
};

const createUser = async (req, res) => {
  try {
    const { nama, email, password, role, provinsi_id, kota_id, kecamatan_id } = req.body;

    const hashedPassword = await bcrypt.hash(password, 10);

    const data = await tambahUser({
      nama,
      email,
      password: hashedPassword,
      role,
      provinsi_id,
      kota_id,
      kecamatan_id,
    });

    try {
      await transporter.sendMail({
        from: '"Arena Hub" <no-reply@arenahub.com>',
        to: email,
        subject: "Welcome to Arena Hub",
        text: `Halo ${nama}, akun kamu berhasil dibuat di Arena Hub!`,
      });
    } catch (err) {
      console.log("Email error:", err.message);
    }

    return resSukses(res, 201, "User berhasil dibuat", data);
  } catch (error) {
    return resGagal(res, 500, error.message);
  }
};

const updateUser = async (req, res) => {
  try {
    const id = req.params.id;

    const userLama = await tampilUserById(id);
    if (!userLama) {
      return resGagal(res, 404, "User tidak ditemukan");
    }

    const { nama, email, password, role, provinsi_id, kota_id, kecamatan_id } = req.body;

    let hashedPassword = userLama.password;

    if (password) {
      hashedPassword = await bcrypt.hash(password, 10);
    }

    const data = await ubahUser(id, {
      nama,
      email,
      password: hashedPassword,
      role,
      provinsi_id,
      kota_id,
      kecamatan_id,
    });

    return resSukses(res, 200, "User berhasil diupdate", data);
  } catch (error) {
    return resGagal(res, 500, error.message);
  }
};

const deleteUser = async (req, res) => {
  try {
    const id = req.params.id;

    const user = await tampilUserById(id);
    if (!user) {
      return resGagal(res, 404, "User tidak ditemukan");
    }

    await hapusUser(id);

    return resSukses(res, 200, "User berhasil dihapus");
  } catch (error) {
    return resGagal(res, 500, error.message);
  }
};

module.exports = {
  getAllUser,
  getUserById,
  createUser,
  updateUser,
  deleteUser,
};
