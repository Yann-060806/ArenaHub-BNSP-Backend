const jwt = require("jsonwebtoken");

const buatAksesToken = (user) => {
  return jwt.sign(
    {
      id: user.id,
      username: user.username,
      role: user.role,
    },
    process.env.JWT_SECRET,
    { expiresIn: "1h" },
  );
};

module.exports = buatAksesToken;
