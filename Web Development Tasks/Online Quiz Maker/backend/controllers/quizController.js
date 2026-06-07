const Quiz = require('../models/Quiz');

exports.createQuiz = async (req, res) => {
    try {
        const quiz = new Quiz({ ...req.body, creator: req.user.id });
        await quiz.save();
        res.status(201).json(quiz);
    } catch (err) {
        res.status(500).json({ error: err.message });
    }
};

exports.getAllQuizzes = async (req, res) => {
    try {
        const quizzes = await Quiz.find().select('-questions.correctOption');
        res.json(quizzes);
    } catch (err) {
        res.status(500).json({ error: err.message });
    }
};

exports.getQuizById = async (req, res) => {
    try {
        const quiz = await Quiz.findById(req.params.id).select('-questions.correctOption');
        if (!quiz) return res.status(404).json({ msg: 'Quiz not found' });
        res.json(quiz);
    } catch (err) {
        res.status(500).json({ error: err.message });
    }
};

exports.submitQuiz = async (req, res) => {
    try {
        const quiz = await Quiz.findById(req.params.id);
        const userAnswers = req.body.answers;
        let score = 0;
        const feedback = quiz.questions.map((q, idx) => {
            const isCorrect = q.correctOption === userAnswers[idx];
            if (isCorrect) score++;
            return { questionText: q.questionText, correctOption: q.correctOption, userOption: userAnswers[idx], isCorrect };
        });
        res.json({ score, total: quiz.questions.length, feedback });
    } catch (err) {
        res.status(500).json({ error: err.message });
    }
};
