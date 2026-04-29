const jwt = require("jsonwebtoken");
const { resGagal } = require("../helpers/payload.js");

const verifyToken =
  (roles = []) =>
  (req, res, next) => {
    try {
      const authHeader = req.headers.authorization;
      if (!authHeader) {
        return resGagal(
          res,
          401,
          "Maaf, token tidak ditemukan, silahkan login",
        );
      }

      const token = authHeader.split(" ")[1];
      if (!token) {
        return resGagal(res, 401, "Format token salah");
      }
      const decoded = jwt.verify(token, process.env.JWT_SECRET);
      req.user = decoded;
      if (roles.length && !roles.includes(decoded.role)) {
        return resGagal(res, 403, "Maaf, akses ditolak");
      }
      next();
    } catch (error) {
      return resGagal(res, 401, "Maaf, token tidak valid atau expired");
    }
  };

module.exports = verifyToken;
