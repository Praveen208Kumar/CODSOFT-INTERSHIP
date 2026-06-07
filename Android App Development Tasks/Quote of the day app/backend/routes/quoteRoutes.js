const express = require('express');
const router = express.Router();
const auth = require('../middleware/authMiddleware');
const { getDailyQuote, getFavorites, toggleFavorite } = require('../controllers/quoteController');

router.get('/daily', getDailyQuote);
router.get('/favorites', auth, getFavorites);
router.post('/favorite', auth, toggleFavorite);

module.exports = router;
