const express = require("express");
const router = express.Router();
const storeController = require("../controllers/store.controller");
const { verifyToken, isAdmin } = require("../middleware/auth.middleware");

router.post("/stores", [verifyToken, isAdmin], storeController.createStore);
router.get("/stores", verifyToken, storeController.getAllStores);

module.exports = router;