const { register, login } = require("../controllers/authController");

const authRoutes = async (req, res) => {
  if (req.url === "/api/auth/register" && req.method === "POST") {
    return register(req, res);
  }

  if (req.url === "/api/auth/login" && req.method === "POST") {
    return login(req, res);
  }

  return false;
};

module.exports = authRoutes;
