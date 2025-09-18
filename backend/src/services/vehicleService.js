const fs = require("fs");
const path = require("path");
const Fuse = require("fuse.js");

const dataPath = path.join(__dirname, "..", "..", "public", "car.json");
const favoritePath = path.join(__dirname, "..", "..", "public", "favorite-car.json");
const viewedPath = path.join(__dirname, "..", "..", "public", "car-view.json");

const pickItems = (arr, n = 3) => {
  const shuffled = arr.sort(() => 0.5 - Math.random());
  return shuffled.slice(0, n);
};

const readJson = (filePath) => {
  try {
    const raw = fs.readFileSync(filePath, "utf8");
    return JSON.parse(raw);
  } catch (err) {
    console.error(">>> Lỗi đọc file:", err.message);
    return [];
  }
};

const getVehicles = () => readJson(dataPath);

const searchVehicles = (query) => {
  const vehicles = getVehicles();

  if (!query) return vehicles;

  const options = {
    keys: ["brand", "model", "color", "description"],
    threshold: 0.3,
  };

  const fuse = new Fuse(vehicles, options);
  const results = fuse.search(query);

  return results.map((r) => r.item);
};

const getFeaturedFavorites = (limit = 3) => {
  const vehicles = getVehicles();
  const favoritesData = readJson(favoritePath);

  const allIds = favoritesData.flatMap((u) => u.favorites);
  const selectedIds = pickItems(allIds, limit);

  return vehicles.filter((v) => selectedIds.includes(v.id));
};

const getFeaturedViewed = (limit = 3) => {
  const vehicles = getVehicles();
  const viewedData = readJson(viewedPath);

  const allIds = viewedData.flatMap((u) => u.recently_viewed);
  const selectedIds = pickItems(allIds, limit);

  return vehicles.filter((v) => selectedIds.includes(v.id));
};

module.exports = { 
  getVehicles, 
  searchVehicles, 
  getFeaturedFavorites, 
  getFeaturedViewed 
};
