const { User } = require("../db/models/index.js");

const tampilSemuaUser = async () => {
  return await User.findAll({
    attributes: { exclude: ["password"] },
  });
};

const tampilUserById = async (id) => {
  return await User.findByPk(id, {
    attributes: { exclude: ["password"] },
  });
};

const tambahUser = async (body) => {
  return await User.create(body);
};

const ubahUser = async (id, body) => {
  const data = await User.findByPk(id);
  await data.update(body);
  return data;
};

const hapusUser = async (id) => {
  const data = await User.findByPk(id);
  await data.destroy();
  return data;
};

module.exports = {
  tampilSemuaUser,
  tampilUserById,
  tambahUser,
  ubahUser,
  hapusUser,
};
