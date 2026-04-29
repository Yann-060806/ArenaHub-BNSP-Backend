const resSukses = (res, code, message, data) => {
  return res.status(code).json({ status: "success", message, data });
};

const resGagal = (res, code, message, errors) => {
  return res.status(code).json({ status: "error", message, errors });
};

module.exports = { resSukses, resGagal };
