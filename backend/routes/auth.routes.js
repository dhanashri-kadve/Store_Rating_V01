const express = require('express');
const router = express.Router();
const userController = require('../controllers/user.controller');
const { verifyToken, isAdmin } = require('../middleware/auth.middleware');

router.post('/signup', userController.signup);
router.post('/login', userController.login);
router.put('/users/password', verifyToken, userController.updatePassword);
router.get('/users', [verifyToken, isAdmin], userController.getUsers);

module.exports = router;