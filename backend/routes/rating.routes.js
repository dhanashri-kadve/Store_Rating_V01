const express = require("express");
const router = express.Router();
const ratingController = require("../controllers/rating.controller");
const { verifyToken, isUser, isStoreOwner } = require("../middleware/auth.middleware");

router.post("/ratings", [verifyToken, isUser], ratingController.submitRating);
router.get("/my-store/ratings", [verifyToken, isStoreOwner], ratingController.getRatingsForStoreOwner);

module.exports = router;