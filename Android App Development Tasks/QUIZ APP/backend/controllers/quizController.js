const Quiz = require('../models/Quiz');
const fallbackQuizzes = require('../data/fallbackQuizzes');
const mongoose = require('mongoose');

exports.getAllQuizzes = async (req, res) => {
  try {
    if (mongoose.connection.readyState !== 1) {
      console.log('MongoDB not connected, using fallback data.');
      return res.json(fallbackQuizzes.map(q => ({ _id: q._id, title: q.title, description: q.description, category: q.category })));
    }
    const quizzes = await Quiz.find().select('title description category');
    res.json(quizzes);
  } catch (error) {
    console.error('Database error, using fallback:', error.message);
    res.json(fallbackQuizzes.map(q => ({ _id: q._id, title: q.title, description: q.description, category: q.category })));
  }
};

exports.getQuizById = async (req, res) => {
  try {
    if (mongoose.connection.readyState !== 1) {
      const quiz = fallbackQuizzes.find(q => q._id === req.params.id);
      if (!quiz) return res.status(404).json({ message: 'Quiz not found' });
      return res.json(quiz);
    }
    const quiz = await Quiz.findById(req.params.id);
    if (!quiz) return res.status(404).json({ message: 'Quiz not found' });
    res.json(quiz);
  } catch (error) {
    const quiz = fallbackQuizzes.find(q => q._id === req.params.id);
    if (quiz) return res.json(quiz);
    res.status(500).json({ message: 'Server Error', error: error.message });
  }
};
