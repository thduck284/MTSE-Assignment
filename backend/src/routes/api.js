const express = require("express");
const { createUser, handleLogin, getUser, getAccount, forgotPassword, verifyOtp, resetPassword} = require("../controllers/userController");
const { getVehicles, getFeaturedViewed, getFeaturedFavorites } = require("../controllers/vehicleController");
const auth = require("../middleware/auth");
const delay = require("../middleware/delay");

const routerAPI = express.Router();

routerAPI.get("/", (req, res) => res.status(200).json("Hello world api"));
routerAPI.post("/register", createUser);
routerAPI.post("/login", handleLogin);
routerAPI.get("/user", getUser);
routerAPI.get("/account", delay, getAccount);
routerAPI.post("/forgot-password", forgotPassword);
routerAPI.post("/verify-otp", verifyOtp);
routerAPI.post("/reset-password", resetPassword);
routerAPI.get("/vehicles", getVehicles);
routerAPI.get("/vehicles-favorirte", getFeaturedFavorites);
routerAPI.get("/vehicles-view", getFeaturedViewed);

module.exports = routerAPI;
