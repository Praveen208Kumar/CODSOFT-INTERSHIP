import { useState, useEffect } from 'react';

const Question = ({ question, onAnswer }) => {
  const [selectedOption, setSelectedOption] = useState(null);
  const [isAnswered, setIsAnswered] = useState(false);

  useEffect(() => {
    setSelectedOption(null);
    setIsAnswered(false);
  }, [question]);

  const handleOptionClick = (index) => {
    if (isAnswered) return;

    setSelectedOption(index);
    setIsAnswered(true);
    const isCorrect = index === question.correctAnswerIndex;
    onAnswer(index, isCorrect);
  };

  return (
    <div className="question-card">
      <h3 className="question-text">{question.questionText}</h3>
      <div className="options-container">
        {question.options.map((option, index) => {
          let className = "option-btn";
          if (isAnswered) {
            if (index === question.correctAnswerIndex) {
              className += " correct";
            } else if (index === selectedOption) {
              className += " incorrect";
            }
            className += " disabled";
          } else if (selectedOption === index) {
            className += " selected";
          }

          return (
            <button
              key={index}
              className={className}
              onClick={() => handleOptionClick(index)}
              disabled={isAnswered}
            >
              <span className="option-label">{String.fromCharCode(65 + index)}</span>
              <span className="option-content">{option}</span>
            </button>
          );
        })}
      </div>
    </div>
  );
};

export default Question;
