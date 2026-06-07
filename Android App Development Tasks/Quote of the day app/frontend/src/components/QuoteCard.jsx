import { FaHeart, FaRegHeart, FaShareAlt } from 'react-icons/fa';

const QuoteCard = ({ quote, isFavorite, onToggleFavorite, onShare }) => {
  return (
    <div className="quote-card">
      <div className="quote-content">
        <p className="quote-text">"{quote.text}"</p>
        <p className="quote-author">- {quote.author}</p>
      </div>
      <div className="quote-actions">
        <button onClick={() => onToggleFavorite(quote)} className="action-btn favorite">
          {isFavorite ? <FaHeart color="#e74c3c" /> : <FaRegHeart />}
        </button>
        <button onClick={() => onShare(quote)} className="action-btn share">
          <FaShareAlt />
        </button>
      </div>
    </div>
  );
};

export default QuoteCard;
