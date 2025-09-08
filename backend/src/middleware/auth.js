require("dotenv").config();
const jwt = require("jsonwebtoken");

const auth = (req, res, next) => {
  const white_lists = ["/", "/register", "/login", "/forgot-password", "/verify-otp", "/reset-password", "/vehicles",];

  if (white_lists.find((item) => req.originalUrl.includes(item))) {
    return next();
  }

  const authHeader = req?.headers?.authorization;
  if (authHeader && authHeader.split(" ")[1]) {
    const token = authHeader.split(" ")[1];
    try {
      const decoded = jwt.verify(token, process.env.JWT_SECRET);
      req.user = {
        email: decoded.email,
        name: decoded.name,
        createdBy: "hoidanit",
      };
      console.log(">>> check token:", decoded);
      return next();
    } catch (error) {
      return res.status(401).json({
        message: "Token bị hết hạn hoặc không hợp lệ",
      });
    }
  } else {
    return res.status(401).json({
      message: "Bạn chưa truyền Access Token ở header hoặc token bị sai",
    });
  }
};

module.exports = auth;
