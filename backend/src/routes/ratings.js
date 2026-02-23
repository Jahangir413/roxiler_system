const express = require('express');
const router = express.Router();
const { authenticate } = require('../middleware/auth');
const { submitRating, getUserRating } = require('../controllers/ratingController');

router.post('/', authenticate, submitRating);
router.get('/:storeId', authenticate, getUserRating);

module.exports = router;