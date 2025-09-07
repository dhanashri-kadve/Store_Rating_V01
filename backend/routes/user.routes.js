const express = require("express");
const router = express.Router();
const userController = require("../controllers/user.controller");
const { verifyToken, isAdmin } = require("../middleware/auth.middleware");

router.post("/signup", userController.signup);
router.post("/login", userController.login);
router.get("/users", [verifyToken, isAdmin], userController.getUsers);
router.get("/dashboard/admin", [verifyToken, isAdmin], userController.getAdminDashboardData);

module.exports = router;