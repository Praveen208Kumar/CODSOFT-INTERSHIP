import { useState, useEffect } from 'react';
import axios from 'axios';
import { Link, useNavigate } from 'react-router-dom';
import { FaPlay, FaRandom } from 'react-icons/fa';

const Home = () => {
  const [quizzes, setQuizzes] = useState([]);
  const [loading, setLoading] = useState(true);
  const navigate = useNavigate();

  useEffect(() => {
    const fetchQuizzes = async () => {
      try {
        const res = await axios.get('http:
        setQuizzes(res.data);
      } catch (err) {
        console.error('Error fetching quizzes:', err);
      } finally {
        setLoading(false);
      }
    };
    fetchQuizzes();
  }, []);

  const handleRandomQuiz = () => {
    if (quizzes.length > 0) {
      const randomIndex = Math.floor(Math.random() * quizzes.length);
      navigate(`/quiz/${quizzes[randomIndex]._id}`);
    }
  };

  if (loading) return <div className="loading">Loading amazing quizzes...</div>;

  return (
    <div className="home-container">
      <header className="hero">
        <h1>Welcome to QuizMaster</h1>
        <p>Challenge yourself and learn something new today!</p>
        <button onClick={handleRandomQuiz} className="btn btn-random">
          <FaRandom /> Start Random Quiz
        </button>
      </header>

      <section className="quiz-list-section">
        <h2>Available Quizzes</h2>
        <div className="quiz-grid">
          {quizzes.map((quiz) => (
            <div key={quiz._id} className="quiz-card">
              <div className="quiz-info">
                <span className="category">{quiz.category}</span>
                <h3>{quiz.title}</h3>
                <p>{quiz.description}</p>
              </div>
              <Link to={`/quiz/${quiz._id}`} className="btn btn-start">
                <FaPlay /> Start Quiz
              </Link>
            </div>
          ))}
        </div>
      </section>
    </div>
  );
};

export default Home;
