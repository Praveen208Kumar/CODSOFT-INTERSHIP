import { BrowserRouter as Router, Routes, Route } from 'react-router-dom';
import Home from './pages/Home';
import QuizPage from './pages/QuizPage';
import './App.css';

function App() {
  return (
    <Router>
      <div className="app">
        <nav className="navbar">
          <div className="nav-container">
            <a href="/" className="logo">QuizMaster</a>
          </div>
        </nav>
        <main className="container">
          <Routes>
            <Route path="/" element={<Home />} />
            <Route path="/quiz/:id" element={<QuizPage />} />
          </Routes>
        </main>
        <footer className="app-footer">
          <p>&copy; 2026 QuizMaster. All rights reserved.</p>
        </footer>
      </div>
    </Router>
  );
}

export default App;
