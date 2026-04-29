const { User } = require("../db/models/index.js");

const tambahUser = async (body) => {
  return await User.create(body);
};

const ambilEmail = async (email) => {
  return await User.findOne({
    where: { email },
  });
};

module.exports = {
  tambahUser,
  ambilEmail,
};
