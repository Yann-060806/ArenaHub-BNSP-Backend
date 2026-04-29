const bcrypt = require("bcrypt");
const jwt = require("jsonwebtoken");

const { tambahUser, ambilEmail } = require("./auth.service.js");
const { resSukses, resGagal } = require("../helpers/payload.js");
const buatAksesToken = require("../helpers/generateToken.js");

const register = async (req, res) => {
  try {
    const { nama, email, password, provinsi_id, kota_id, kecamatan_id } = req.body;

    const hashedPassword = await bcrypt.hash(password, 10);

    const user = await tambahUser({
      nama,
      email,
      password: hashedPassword,
      provinsi_id,
      kota_id,
      kecamatan_id,
    });

    return resSukses(res, 201, "User berhasil dibuat", user);
  } catch (error) {
    return resGagal(res, 500, error.message);
  }
};

const login = async (req, res) => {
  try {
    const { email, password } = req.body;

    const user = await ambilEmail(email);

    if (!user) {
      return resGagal(res, 404, "Email tidak ditemukan");
    }

    const isMatch = await bcrypt.compare(password, user.password);

    if (!isMatch) {
      return resGagal(res, 401, "Password salah");
    }

    const token = buatAksesToken(user);
    const decoded = jwt.verify(token, process.env.JWT_SECRET);

    return res.status(200).json({
      status: "success",
      message: "Login berhasil",
      token,
      user: {
        id: decoded.id,
        email: decoded.email,
        role: decoded.role,
        provinsi: user.provinsi_id,
        kota: user.kota_id,
        kecamatan: user.kecamatan_id,
      },
    });
  } catch (error) {
    return resGagal(res, 500, error.message);
  }
};

module.exports = { register, login };
