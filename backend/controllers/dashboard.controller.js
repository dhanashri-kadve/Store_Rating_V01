const User = require('../models/user.model');
const Store = require('../models/store.model');
const Rating = require('../models/rating.model');

exports.getAdminDashboardData = async (req, res) => {
  try {
    const totalUsers = await User.count();
    const totalStores = await Store.count();
    const totalRatings = await Rating.count();

    res.status(200).json({
      totalUsers,
      totalStores,
      totalRatings,
    });
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};