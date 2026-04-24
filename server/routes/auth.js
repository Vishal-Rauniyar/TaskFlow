const express = require('express');
const router = express.Router();
const { signup, login, getMe } = require('../controllers/authController');
const { signupValidator, loginValidator } = require('../middleware/validate');
const { protect } = require('../middleware/auth');

router.post('/signup', signupValidator, signup);
router.post('/login', loginValidator, login);
router.get('/me', protect, getMe);

module.exports = router;
