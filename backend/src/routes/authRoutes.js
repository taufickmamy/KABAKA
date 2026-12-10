const express = require('express');
const authenticateToken = require('../middleware/authenticateToken');
const authController = require('../controllers/authController');

const router = express.Router();

router.post('/register', authController.register);
router.post('/login', authController.login);
router.get('/me', authenticateToken, authController.getCurrentUser);

module.exports = router;
