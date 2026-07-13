const express = require('express');
const router = express.Router();
const { addReview, getProductReviews } = require('../controllers/reviewController');
const auth = require('../middleware/auth');

router.post('/:productId', auth, addReview);
router.get('/:productId', getProductReviews);

module.exports = router;
