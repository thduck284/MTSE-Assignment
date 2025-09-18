import axios from "./axios.customize";

const createUserApi = async (name, email, password) => {
  const URL_API = "/v1/api/register";
  const data = { name, email, password };
  return await axios.post(URL_API, data);
};

const loginApi = (email, password) => {
  const URL_API = "/v1/api/login";
  const data = { email, password };
  return axios.post(URL_API, data);
};

const getUserApi = () => {
  const URL_API = "/v1/api/user";
  return axios.get(URL_API);
};

const forgotPasswordApi = (email) => {
  const URL_API = "/v1/api/forgot-password";
  return axios.post(URL_API, { email });
};

const verifyOtpApi = (email, otp) => {
  const URL_API = "/v1/api/verify-otp";
  return axios.post(URL_API, { email, otp });
};

const resetPasswordApi = (email, newPassword) => {
  const URL_API = "/v1/api/reset-password";
  return axios.post(URL_API, { email, newPassword });
};

const getVehiclesApi = async (page = 1, limit = 6, searchTerm = "") => {
  return await axios.get("/v1/api/vehicles", {
    params: { page, limit, q: searchTerm}
  });
};

const getFeaturedFavoritesApi = async (limit = 3) => {
  return await axios.get("/v1/api/vehicles-favorirte", {
    params: { limit }
  });
};

const getFeaturedViewedApi = async (limit = 3) => {
  return await axios.get("/v1/api/vehicles-view", {
    params: { limit }
  });
};

export {
  createUserApi,
  loginApi,
  getUserApi,
  forgotPasswordApi,
  verifyOtpApi,
  resetPasswordApi,
  getVehiclesApi,
  getFeaturedFavoritesApi,
  getFeaturedViewedApi,
};