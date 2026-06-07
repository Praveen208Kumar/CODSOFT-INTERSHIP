import { useContext } from 'react';
import { Link } from 'react-router-dom';
import { AuthContext } from '../context/AuthContext';

const Navbar = () => {
    const { user, logout } = useContext(AuthContext);

    return (
        <nav className="navbar">
            <div className="shell">
                <Link to="/" className="brand">QuizBrain</Link>
                <div className="nav-links">
                    <Link to="/quizzes">Take a Quiz</Link>
                    {user ? (
                        <>
                            <Link to="/create">Create Quiz</Link>
                            <span className="user-tag">{user.username}</span>
                            <button onClick={logout} className="logout-btn">Exit</button>
                        </>
                    ) : (
                        <>
                            <Link to="/login">Login</Link>
                            <Link to="/register" className="reg-btn">Start Free</Link>
                        </>
                    )}
                </div>
            </div>
        </nav>
    );
};

export default Navbar;
