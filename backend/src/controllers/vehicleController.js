const vehicleService = require("../services/vehicleService");

const getVehicles = (req, res) => {
  try {
    const { page = 1, limit = 10, q } = req.query;

    const allVehicles = q
      ? vehicleService.searchVehicles(q)
      : vehicleService.getVehicles();

    const startIndex = (page - 1) * limit;
    const endIndex = page * limit;
    const results = allVehicles.slice(startIndex, endIndex);

    res.json({
      page: parseInt(page),
      limit: parseInt(limit),
      total: allVehicles.length,
      vehicles: results,
    });
  } catch (err) {
    res.status(500).json({ message: err.message });
  }
};

const getFeaturedFavorites = (req, res) => {
  try {
    const { limit = 3 } = req.query;
    const vehicles = vehicleService.getFeaturedFavorites(parseInt(limit));
    res.json({ vehicles });
  } catch (err) {
    res.status(500).json({ message: err.message });
  }
};

const getFeaturedViewed = (req, res) => {
  try {
    const { limit = 3 } = req.query;
    const vehicles = vehicleService.getFeaturedViewed(parseInt(limit));
    res.json({ vehicles });
  } catch (err) {
    res.status(500).json({ message: err.message });
  }
};

module.exports = { 
  getVehicles, 
  getFeaturedFavorites, 
  getFeaturedViewed 
};