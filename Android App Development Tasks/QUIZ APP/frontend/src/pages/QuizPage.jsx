import { useState, useEffect } from 'react';
import { useParams, useNavigate } from 'react-router-dom';
import axios from 'axios';
import Question from '../components/Question';
import Result from '../components/Result';

const QuizPage = () => {
  const { id } = useParams();
  const navigate = useNavigate();
  const [quiz, setQuiz] = useState(null);
  const [currentQuestionIndex, setCurrentQuestionIndex] = useState(0);
  const [score, setScore] = useState(0);
  const [showResult, setShowResult] = useState(false);
  const [loading, setLoading] = useState(true);
  const [userAnswers, setUserAnswers] = useState([]);

  useEffect(() => {
    const fetchQuiz = async () => {
      try {
        const res = await axios.get(`http:
        setQuiz(res.data);
      } catch (err) {
        console.error('Error fetching quiz:', err);
        navigate('/');
      } finally {
        setLoading(false);
      }
    };
    fetchQuiz();
  }, [id, navigate]);

  const handleAnswer = (selectedIndex, isCorrect) => {
    const newUserAnswer = {
      question: quiz.questions[currentQuestionIndex].questionText,
      selected: quiz.questions[currentQuestionIndex].options[selectedIndex],
      correct: quiz.questions[currentQuestionIndex].options[quiz.questions[currentQuestionIndex].correctAnswerIndex],
      isCorrect
    };
    setUserAnswers([...userAnswers, newUserAnswer]);

    if (isCorrect) {
      setScore(score + 1);
    }

    setTimeout(() => {
      if (currentQuestionIndex + 1 < quiz.questions.length) {
        setCurrentQuestionIndex(currentQuestionIndex + 1);
      } else {
        setShowResult(true);
      }
    }, 1500); 
  };

  if (loading) return <div className="loading">Loading quiz...</div>;
  if (!quiz) return <div>Quiz not found.</div>;

  if (showResult) {
    return <Result score={score} total={quiz.questions.length} userAnswers={userAnswers} />;
  }

  const currentQuestion = quiz.questions[currentQuestionIndex];

  return (
    <div className="quiz-page">
      <div className="quiz-header">
        <h2>{quiz.title}</h2>
        <div className="progress">
          Question {currentQuestionIndex + 1} of {quiz.questions.length}
        </div>
      </div>
      <Question 
        question={currentQuestion} 
        onAnswer={handleAnswer} 
      />
    </div>
  );
};

export default QuizPage;
