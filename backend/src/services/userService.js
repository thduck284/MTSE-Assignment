require("dotenv").config();
const User = require("../models/user");
const bcrypt = require("bcrypt");
const jwt = require("jsonwebtoken");
const { sendOTP, verifyOTP } = require("./otpService");

const saltRounds = 10;

const createUserService = async (name, email, password) => {
  try {
    const existingUser = await User.findOne({ email });
    if (existingUser) {
      return {
        EC: 1,
        EM: `User with email ${email} already exists`,
      };
    }

    const hashPassword = await bcrypt.hash(password, saltRounds);

    const newUser = await User.create({
      name,
      email,
      password: hashPassword,
      role: "User",
    });

    return {
      EC: 0,
      EM: "User created successfully",
      user: {
        name: newUser.name,
        email: newUser.email,
      },
    };
  } catch (error) {
    console.log(">>> Error createUserService:", error);
    return {
      EC: -1,
      EM: "Internal server error",
    };
  }
};

const loginService = async (email, password) => {
  try {
    const user = await User.findOne({ email });
    if (!user) {
      return {
        EC: 2,
        EM: "Email hoặc password không hợp lệ",
      };
    }

    const isMatch = await bcrypt.compare(password, user.password);
    if (!isMatch) {
      return {
        EC: 1,
        EM: "mail hoặc password không hợp lệ",
      };
    } else {
      const payload = {
        email: user.email,
        name: user.name,
      };

      const access_token = jwt.sign(payload, process.env.JWT_SECRET, {
        expiresIn: process.env.JWT_EXPIRE,
      });

      return {
        EC: 0,
        EM: "Login successfully",
        access_token,
        user: {
          email: user.email,
          name: user.name,
        },
      };
    }
  } catch (error) {
    console.log(">>> Error loginService:", error);
    return null;
  }
};

const getUserService = async () => {
  try {
    const result = await User.find({}).select("-password");
    return result;
  } catch (error) {
    console.log(">>> Error getUserService:", error);
    return null;
  }
};

const forgotPasswordService = async (email) => {
  try {
    const user = await User.findOne({ email });
    if (!user) return { EC: 1, EM: "Email chưa được đăng ký" };

    await sendOTP(email);
    return { EC: 0, EM: "OTP đã được gửi vào email của bạn" };
  } catch (error) {
    console.log(">>> Error forgotPasswordService:", error);
    return { EC: -1, EM: "Internal server error" };
  }
};

const verifyOtpService = async (email, otp) => {
  try {
    const isValid = verifyOTP(email, otp);
    if (!isValid) return { EC: 1, EM: "OTP không hợp lệ hoặc đã hết hạn" };
    return { EC: 0, EM: "OTP hợp lệ" };
  } catch (error) {
    console.log(">>> Error verifyOtpService:", error);
    return { EC: -1, EM: "Internal server error" };
  }
};

const resetPasswordService = async (email, newPassword) => {
  try {
    const user = await User.findOne({ email });
    if (!user) return { EC: 2, EM: "User không tồn tại" };

    const hashPassword = await bcrypt.hash(newPassword, saltRounds);
    user.password = hashPassword;
    await user.save();

    return { EC: 0, EM: "Đặt lại mật khẩu thành công" };
  } catch (error) {
    console.log(">>> Error resetPasswordService:", error);
    return { EC: -1, EM: "Internal server error" };
  }
};

module.exports = {
  createUserService,
  loginService,
  getUserService,
  forgotPasswordService,
  verifyOtpService,
  resetPasswordService,
};
