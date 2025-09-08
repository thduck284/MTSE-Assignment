const fs = require("fs");
const path = require("path");
const Fuse = require("fuse.js");

const dataPath = path.join(__dirname, "..", "..", "public", "data.json");

const getVehicles = () => {
  try {
    const rawData = fs.readFileSync(dataPath, "utf8");
    return JSON.parse(rawData);
  } catch (err) {
    console.error(">>> Lỗi đọc file:", err.message);
    throw new Error("Không thể đọc dữ liệu xe");
  }
};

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

module.exports = { getVehicles, searchVehicles };
