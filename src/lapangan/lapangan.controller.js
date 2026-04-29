const fs = require("fs");
const path = require("path");

const {
  tampilSemuaLapangan,
  tampilLapanganById,
  tambahLapangan,
  ubahLapangan,
  hapusLapangan,
} = require("./lapangan.service");

const { resSukses, resGagal } = require("../helpers/payload.js");

const getAllLapangan = async (req, res) => {
  try {
    const data = await tampilSemuaLapangan();

    const result = data.map((item) => ({
      ...item.toJSON(),
      url: item.foto
        ? `${req.protocol}://${req.get("host")}/uploads/${item.foto}`
        : null,

      provinsi: item.provinsi_id,
      kota: item.kota_id,
      kecamatan: item.kecamatan_id,
    }));

    return resSukses(res, 200, "Data Lapangan", result);
  } catch (error) {
    return resGagal(res, 500, error.message);
  }
};

const getLapanganById = async (req, res) => {
  try {
    const data = await tampilLapanganById(req.params.id);

    if (!data) {
      return resGagal(res, 404, "Data tidak ditemukan");
    }

    const result = {
      ...data.toJSON(),
      url: data.foto
        ? `${req.protocol}://${req.get("host")}/uploads/${data.foto}`
        : null,
    };

    return resSukses(res, 200, "Data Lapangan By Id", result);
  } catch (error) {
    return resGagal(res, 500, error.message);
  }
};

const createLapangan = async (req, res) => {
  try {
    if (!req.file) {
      return resGagal(res, 400, "Foto wajib diupload");
    }

    const { nama_lapangan, provinsi_id, kota_id, kecamatan_id, alamat, harga } =
      req.body;

    const foto = path.basename(req.file.path);

    const body = {
      nama_lapangan,
      provinsi_id,
      kota_id,
      kecamatan_id,
      alamat,
      harga,
      foto,
    };

    const data = await tambahLapangan(body);

    const result = {
      ...data.toJSON(),
      url: `${req.protocol}://${req.get("host")}/uploads/${foto}`,
    };

    return resSukses(res, 201, "Lapangan berhasil ditambahkan", result);
  } catch (error) {
    return resGagal(res, 500, error.message);
  }
};

const updateLapangan = async (req, res) => {
  try {
    const id = req.params.id;

    const dataLama = await tampilLapanganById(id);
    if (!dataLama) {
      return resGagal(res, 404, "Data tidak ditemukan");
    }

    const { nama_lapangan, provinsi_id, kota_id, kecamatan_id, alamat, harga } =
      req.body;

    let foto = dataLama.foto;

    if (req.file) {
      if (foto) {
        const oldPath = path.join(__dirname, "../uploads", foto);
        if (fs.existsSync(oldPath)) fs.unlinkSync(oldPath);
      }

      foto = path.basename(req.file.path);
    }

    const body = {
      nama_lapangan,
      provinsi_id,
      kota_id,
      kecamatan_id,
      alamat,
      harga,
      foto,
    };

    const updated = await ubahLapangan(id, body);

    const result = {
      ...updated.toJSON(),
      url: foto ? `${req.protocol}://${req.get("host")}/uploads/${foto}` : null,
    };

    return resSukses(res, 200, "Lapangan berhasil diupdate", result);
  } catch (error) {
    return resGagal(res, 500, error.message);
  }
};

const deleteLapangan = async (req, res) => {
  try {
    const data = await tampilLapanganById(req.params.id);

    if (!data) {
      return resGagal(res, 404, "Data tidak ditemukan");
    }

    if (data.foto) {
      const filePath = path.join(__dirname, "../uploads", data.foto);
      if (fs.existsSync(filePath)) fs.unlinkSync(filePath);
    }

    await hapusLapangan(req.params.id);

    return resSukses(res, 200, "Data berhasil dihapus");
  } catch (error) {
    return resGagal(res, 500, error.message);
  }
};

module.exports = {
  getAllLapangan,
  getLapanganById,
  createLapangan,
  updateLapangan,
  deleteLapangan,
};
