const db = require('../models');
const Rating = db.rating;
const User = db.user;
const Store = db.store;

exports.createRating = async (req, res) => {
    try {
        const { storeId, rating, review } = req.body;
        const userId = req.userId; // `req.userId` is set by the `verifyToken` middleware

        // Validate the incoming data
        if (!storeId || !rating) {
            return res.status(400).send({ message: 'Store ID and rating are required!' });
        }

        // Check if the store exists
        const store = await Store.findByPk(storeId);
        if (!store) {
            return res.status(404).send({ message: 'Store not found.' });
        }

        // Check if the user has already rated this store
        const existingRating = await Rating.findOne({
            where: {
                userId: userId,
                storeId: storeId,
            },
        });

        if (existingRating) {
            // Update the existing rating
            existingRating.rating = rating;
            existingRating.review = review;
            await existingRating.save();
            return res.status(200).send({ message: 'Rating updated successfully!' });
        } else {
            // Create a new rating
            await Rating.create({
                rating: rating,
                review: review,
                userId: userId,
                storeId: storeId,
            });
            return res.status(201).send({ message: 'Rating submitted successfully!' });
        }
    } catch (error) {
        console.error('Error creating or updating rating:', error);
        return res.status(500).send({ message: 'Error submitting rating. Please try again later.' });
    }
};
