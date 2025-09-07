const Rating = require("../models/rating.model");
const Store = require("../models/store.model");
const User = require("../models/user.model");
const { Sequelize, QueryTypes } = require("sequelize");
const db = require('../config/db.config');

exports.submitRating = async (req, res) => {
  try {
    const { storeId, rating } = req.body;
    const userId = req.userId;

    const existingRating = await Rating.findOne({
      where: {
        userId: userId,
        storeId: storeId,
      },
    });

    if (existingRating) {
      existingRating.rating = rating;
      await existingRating.save();
      return res.status(200).json({ message: "Rating updated successfully." });
    }

    await Rating.create({
      userId,
      storeId,
      rating,
    });

    res.status(201).json({ message: "Rating submitted successfully." });
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};

exports.getRatingsForStoreOwner = async (req, res) => {
  try {
    const ownerId = req.userId;
    const store = await Store.findOne({ where: { ownerId } });

    if (!store) {
      return res.status(404).json({ message: "Store not found for this owner." });
    }

    const ratings = await Rating.findAll({
      where: { storeId: store.id },
      include: [{ model: User }],
    });

    const averageRating = ratings.length > 0
      ? ratings.reduce((sum, current) => sum + current.rating, 0) / ratings.length
      : null;

    res.status(200).json({ averageRating, ratings });
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};