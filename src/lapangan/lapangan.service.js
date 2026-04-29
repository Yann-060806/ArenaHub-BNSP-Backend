const { Lapangan } = require("../db/models/index.js");

const tampilSemuaLapangan = async () => {
  return await Lapangan.findAll();
};

const tampilLapanganById = async (id) => {
  return await Lapangan.findByPk(id);
};

const tambahLapangan = async (body) => {
  return await Lapangan.create(body);
};

const ubahLapangan = async (id, body) => {
  const data = await Lapangan.findByPk(id);
  await data.update(body);
  return data;
};

const hapusLapangan = async (id) => {
  const data = await Lapangan.findByPk(id);
  await data.destroy();
  return data;
};

module.exports = {
  tampilSemuaLapangan,
  tampilLapanganById,
  tambahLapangan,
  ubahLapangan,
  hapusLapangan,
};
