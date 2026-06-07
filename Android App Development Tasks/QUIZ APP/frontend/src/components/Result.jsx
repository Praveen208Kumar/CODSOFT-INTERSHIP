import { Link } from 'react-router-dom';
import { FaHome, FaRedo, FaCheckCircle, FaTimesCircle } from 'react-icons/fa';

const Result = ({ score, total, userAnswers }) => {
  const percentage = Math.round((score / total) * 100);
  
  let message = "Keep learning!";
  if (percentage === 100) message = "Perfect! You're a QuizMaster!";
  else if (percentage >= 70) message = "Great job! You know your stuff!";
  else if (percentage >= 40) message = "Not bad! Keep practicing.";

  return (
    <div className="result-container">
      <div className="result-card">
        <h2>Quiz Completed!</h2>
        <div className="score-circle">
          <span className="score-num">{score}</span>
          <span className="score-total">/ {total}</span>
        </div>
        <h3>{message}</h3>
        <p className="percentage">{percentage}% Score</p>

        <div className="actions">
          <button onClick={() => window.location.reload()} className="btn btn-restart">
            <FaRedo /> Restart
          </button>
          <Link to="/" className="btn btn-home">
            <FaHome /> Home
          </Link>
        </div>
      </div>

      <div className="review-section">
        <h3>Review your answers</h3>
        {userAnswers.map((answer, index) => (
          <div key={index} className={`review-card ${answer.isCorrect ? 'correct' : 'incorrect'}`}>
            <div className="review-header">
              <span className="q-num">Q{index + 1}</span>
              {answer.isCorrect ? <FaCheckCircle className="icon" /> : <FaTimesCircle className="icon" />}
            </div>
            <p className="q-text">{answer.question}</p>
            <div className="ans-comparison">
              <p>Your answer: <span className="user-ans">{answer.selected}</span></p>
              {!answer.isCorrect && <p>Correct answer: <span className="correct-ans">{answer.correct}</span></p>}
            </div>
          </div>
        ))}
      </div>
    </div>
  );
};

export default Result;
