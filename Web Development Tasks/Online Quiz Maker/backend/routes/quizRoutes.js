const express = require('express');
const router = express.Router();
const { createQuiz, getAllQuizzes, getQuizById, submitQuiz } = require('../controllers/quizController');
const auth = require('../middleware/authMiddleware');

router.get('/', getAllQuizzes);
router.get('/:id', getQuizById);
router.post('/', auth, createQuiz);
router.post('/:id/submit', submitQuiz);

module.exports = router;
