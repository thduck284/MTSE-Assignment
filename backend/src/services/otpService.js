const nodemailer = require("nodemailer");

const otpStore = new Map(); 

const generateOTP = () => {
  return Math.floor(100000 + Math.random() * 900000).toString();
};

const transporter = nodemailer.createTransport({
  service: "gmail",
  auth: {
    user: process.env.EMAIL_USER, 
    pass: process.env.EMAIL_PASS,
  },
});

const sendOTP = async (email) => {
  const otp = generateOTP();
  const expiresAt = Date.now() + 5 * 60 * 1000; 

  otpStore.set(email, { otp, expiresAt });

  const mailOptions = {
    from: process.env.EMAIL_USER,
    to: email,
    subject: "Mã OTP đặt lại mật khẩu",
    text: `Mã OTP của bạn là: ${otp}. Hết hạn trong 5 phút.`,
  };

  await transporter.sendMail(mailOptions);
  return otp;
};

const verifyOTP = (email, otp) => {
  const record = otpStore.get(email);
  if (!record) return false;

  const { otp: storedOtp, expiresAt } = record;

  if (Date.now() > expiresAt) {
    otpStore.delete(email); 
    return false;
  }

  if (storedOtp !== otp) return false;

  otpStore.delete(email); 
  return true;
};

module.exports = {
  sendOTP,
  verifyOTP,
};
