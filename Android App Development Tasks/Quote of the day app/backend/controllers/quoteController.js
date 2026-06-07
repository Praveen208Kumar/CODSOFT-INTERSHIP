const quotes = require('../data/quotes');
const User = require('../models/User');

exports.getDailyQuote = (req, res) => {
  const now = new Date();
  const start = new Date(now.getFullYear(), 0, 0);
  const diff = now - start;
  const oneDay = 1000 * 60 * 60 * 24;
  const dayOfYear = Math.floor(diff / oneDay);
  
  const quoteIndex = dayOfYear % quotes.length;
  res.json(quotes[quoteIndex]);
};

exports.getFavorites = async (req, res) => {
  try {
    const user = await User.findById(req.user.id);
    res.json(user.favorites);
  } catch (error) {
    res.status(500).json({ message: 'Server error' });
  }
};

exports.toggleFavorite = async (req, res) => {
  try {
    const { text, author } = req.body;
    const user = await User.findById(req.user.id);
    
    const index = user.favorites.findIndex(q => q.text === text);
    if (index > -1) {
      user.favorites.splice(index, 1);
    } else {
      user.favorites.push({ text, author });
    }
    
    await user.save();
    res.json(user.favorites);
  } catch (error) {
    res.status(500).json({ message: 'Server error' });
  }
};
