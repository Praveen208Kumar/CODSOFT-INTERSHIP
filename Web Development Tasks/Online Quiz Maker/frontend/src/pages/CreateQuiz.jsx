import { useState, useContext } from 'react';
import { AuthContext } from '../context/AuthContext';
import { useNavigate } from 'react-router-dom';
import api from '../api';

const CreateQuiz = () => {
    const { user } = useContext(AuthContext);
    const navigate = useNavigate();
    const [title, setTitle] = useState('');
    const [description, setDescription] = useState('');
    const [questions, setQuestions] = useState([{ questionText: '', options: ['', '', '', ''], correctOption: 0 }]);

    const addQuestion = () => {
        setQuestions([...questions, { questionText: '', options: ['', '', '', ''], correctOption: 0 }]);
    };

    const handleQuestionChange = (index, value) => {
        const newQuestions = [...questions];
        newQuestions[index].questionText = value;
        setQuestions(newQuestions);
    };

    const handleOptionChange = (qIndex, oIndex, value) => {
        const newQuestions = [...questions];
        newQuestions[qIndex].options[oIndex] = value;
        setQuestions(newQuestions);
    };

    const handleCorrectOptionChange = (qIndex, value) => {
        const newQuestions = [...questions];
        newQuestions[qIndex].correctOption = parseInt(value);
        setQuestions(newQuestions);
    };

    const handleSubmit = async (e) => {
        e.preventDefault();
        try {
            await api.post('/quizzes', { title, description, questions });
            navigate('/quizzes');
        } catch (err) {
            alert('Creation failed');
        }
    };

    if (!user) return <p className="shell">Please login to create quizzes.</p>;

    return (
        <div className="create-view shell">
            <h2>Create a New Quiz</h2>
            <form onSubmit={handleSubmit} className="builder-form">
                <input type="text" placeholder="Quiz Title" value={title} onChange={(e) => setTitle(e.target.value)} required />
                <textarea placeholder="Brief Description" value={description} onChange={(e) => setDescription(e.target.value)}></textarea>
                
                <div className="questions-box">
                    {questions.map((q, qIndex) => (
                        <div key={qIndex} className="question-set">
                            <h4>Question {qIndex + 1}</h4>
                            <input 
                                type="text" 
                                placeholder="Enter question text" 
                                value={q.questionText} 
                                onChange={(e) => handleQuestionChange(qIndex, e.target.value)} 
                                required 
                            />
                            <div className="options-grid">
                                {q.options.map((opt, oIndex) => (
                                    <input 
                                        key={oIndex} 
                                        type="text" 
                                        placeholder={`Option ${oIndex + 1}`} 
                                        value={opt} 
                                        onChange={(e) => handleOptionChange(qIndex, oIndex, e.target.value)} 
                                        required 
                                    />
                                ))}
                            </div>
                            <select value={q.correctOption} onChange={(e) => handleCorrectOptionChange(qIndex, e.target.value)}>
                                {q.options.map((_, i) => (
                                    <option key={i} value={i}>Correct: Option {i + 1}</option>
                                ))}
                            </select>
                        </div>
                    ))}
                </div>
                
                <div className="form-footer">
                    <button type="button" onClick={addQuestion} className="add-btn">Add Question</button>
                    <button type="submit" className="save-btn">Publish Quiz</button>
                </div>
            </form>
        </div>
    );
};

export default CreateQuiz;
