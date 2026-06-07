import { useState, useEffect } from 'react';
import { useParams, useNavigate } from 'react-router-dom';
import api from '../api';

const TakeQuiz = () => {
    const { id } = useParams();
    const navigate = useNavigate();
    const [quiz, setQuiz] = useState(null);
    const [currentIndex, setCurrentIndex] = useState(0);
    const [answers, setAnswers] = useState([]);
    const [finished, setFinished] = useState(false);
    const [result, setResult] = useState(null);

    useEffect(() => {
        const fetchQuiz = async () => {
            const res = await api.get(`/quizzes/${id}`);
            setQuiz(res.data);
            setAnswers(new Array(res.data.questions.length).fill(-1));
        };
        fetchQuiz();
    }, [id]);

    const handleSelect = (optionIndex) => {
        const newAnswers = [...answers];
        newAnswers[currentIndex] = optionIndex;
        setAnswers(newAnswers);
    };

    const handleNext = () => {
        if (currentIndex < quiz.questions.length - 1) {
            setCurrentIndex(currentIndex + 1);
        } else {
            handleSubmit();
        }
    };

    const handleSubmit = async () => {
        const res = await api.post(`/quizzes/${id}/submit`, { answers });
        setResult(res.data);
        setFinished(true);
    };

    if (!quiz) return <p className="shell">Preparing Quiz...</p>;

    if (finished) {
        return (
            <div className="result-view shell">
                <h2>Quiz Complete!</h2>
                <div className="score-ring">
                    <span className="score">{result.score}</span>
                    <span className="total">/ {result.total}</span>
                </div>
                <h3>Detailed Feedback</h3>
                <div className="feedback-list">
                    {result.feedback.map((item, i) => (
                        <div key={i} className={`feedback-item ${item.isCorrect ? 'correct' : 'wrong'}`}>
                            <p><strong>Q{i+1}:</strong> {item.questionText}</p>
                            <p>Your answer: {quiz.questions[i].options[item.userOption] || 'No answer'}</p>
                            {!item.isCorrect && <p>Correct answer: {quiz.questions[i].options[item.correctOption]}</p>}
                        </div>
                    ))}
                </div>
                <button onClick={() => navigate('/quizzes')} className="prime-btn">Back to Quizzes</button>
            </div>
        );
    }

    const currentQuestion = quiz.questions[currentIndex];

    return (
        <div className="play-view shell">
            <div className="play-header">
                <h2>{quiz.title}</h2>
                <div className="progress">Question {currentIndex + 1} of {quiz.questions.length}</div>
            </div>
            
            <div className="question-card">
                <h3>{currentQuestion.questionText}</h3>
                <div className="options-stack">
                    {currentQuestion.options.map((opt, i) => (
                        <button 
                            key={i} 
                            onClick={() => handleSelect(i)} 
                            className={`opt-btn ${answers[currentIndex] === i ? 'selected' : ''}`}
                        >
                            {opt}
                        </button>
                    ))}
                </div>
                <button 
                    onClick={handleNext} 
                    disabled={answers[currentIndex] === -1}
                    className="next-btn"
                >
                    {currentIndex === quiz.questions.length - 1 ? 'Finish' : 'Next Question'}
                </button>
            </div>
        </div>
    );
};

export default TakeQuiz;
