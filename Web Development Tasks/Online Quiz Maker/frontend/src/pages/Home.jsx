import { Link } from 'react-router-dom';

const Home = () => {
    return (
        <div className="home-view">
            <header className="hero-box">
                <h1>Master Any Subject with <span>Interactive</span> Quizzes</h1>
                <p>Create, share, and take quizzes on any topic. Real-time feedback and progress tracking.</p>
                <div className="hero-actions">
                    <Link to="/quizzes" className="prime-btn">Explore Quizzes</Link>
                    <Link to="/create" className="sec-btn">Create Your Own</Link>
                </div>
            </header>
            
            <section className="highlights">
                <div className="highlight">
                    <i className="fas fa-pencil-alt"></i>
                    <h3>Easy Creation</h3>
                    <p>Build complex quizzes in minutes with our intuitive builder.</p>
                </div>
                <div className="highlight">
                    <i className="fas fa-bolt"></i>
                    <h3>Instant Results</h3>
                    <p>Get immediate grading and detailed feedback after every quiz.</p>
                </div>
                <div className="highlight">
                    <i className="fas fa-mobile-alt"></i>
                    <h3>Mobile Ready</h3>
                    <p>Learn on the go with our fully responsive mobile interface.</p>
                </div>
            </section>
        </div>
    );
};

export default Home;
