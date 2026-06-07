import { useState, useEffect } from 'react';
import api from '../api';
import { Link } from 'react-router-dom';

const QuizList = () => {
    const [quizzes, setQuizzes] = useState([]);

    useEffect(() => {
        const fetchQuizzes = async () => {
            const res = await api.get('/quizzes');
            setQuizzes(res.data);
        };
        fetchQuizzes();
    }, []);

    return (
        <div className="view-container shell">
            <h2>Available Quizzes</h2>
            <div className="quiz-grid">
                {quizzes.map(quiz => (
                    <div key={quiz._id} className="quiz-card">
                        <h3>{quiz.title}</h3>
                        <p>{quiz.description}</p>
                        <div className="quiz-meta">
                            <span>{quiz.questions.length} Questions</span>
                            <Link to={`/quiz/${quiz._id}`} className="play-btn">Take Quiz</Link>
                        </div>
                    </div>
                ))}
            </div>
        </div>
    );
};

export default QuizList;
