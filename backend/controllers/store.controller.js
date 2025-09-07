const { Sequelize, QueryTypes } = require('sequelize');
const db = require('../config/db.config');
const Store = db.Store;
const Rating = db.Rating;

exports.createStore = async (req, res) => {
    // ... (existing createStore function)
};

exports.getAllStores = async (req, res) => {
    try {
        const storesWithRatings = await db.sequelize.query(
            `
            SELECT s.*, AVG(r.rating) as overallRating
            FROM Stores AS s
            LEFT JOIN Ratings AS r ON s.id = r.storeId
            GROUP BY s.id
            `,
            { type: QueryTypes.SELECT }
        );

        res.status(200).json(storesWithRatings);
    } catch (error) {
        console.error("Error fetching stores:", error);
        res.status(500).json({ message: "Failed to fetch stores." });
    }
};