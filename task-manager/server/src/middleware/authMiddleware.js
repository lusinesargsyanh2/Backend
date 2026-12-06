
const jwt = require("jsonwebtoken");
const sendResponse = require("../utils/sendResponse");

const authMiddleware = (req, res, next) => {
  const authHeader = req.headers.authorization;

  if (!authHeader || !authHeader.startsWith("Bearer ")) {
    return sendResponse(res, 401, {
      success: false,
      message: "Authentication required",
    });
  }

  const token = authHeader.split(" ")[1];

  try {
    const decoded = jwt.verify(token, process.env.JWT_SECRET);

    req.user = decoded;

    next();
  } catch (error) {
    return sendResponse(res, 401, {
      success: false,
      message: "Invalid or expired token",
    });
  }
};

module.exports = authMiddleware;
