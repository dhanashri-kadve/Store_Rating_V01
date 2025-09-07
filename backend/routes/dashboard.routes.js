const express = require('express');
const router = express.Router();
const dashboardController = require('../controllers/dashboard.controller');
const { verifyToken, isAdmin } = require('../middleware/auth.middleware');

router.get('/dashboard/admin', [verifyToken, isAdmin], dashboardController.getAdminDashboardData);

module.exports = router;