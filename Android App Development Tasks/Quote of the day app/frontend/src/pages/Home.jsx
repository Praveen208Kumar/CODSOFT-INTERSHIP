import { useState, useEffect, useContext } from 'react';
import axios from 'axios';
import { AuthContext } from '../context/AuthContext';
import QuoteCard from '../components/QuoteCard';

const Home = () => {
  const [quote, setQuote] = useState(null);
  const [favorites, setFavorites] = useState([]);
  const { token, user } = useContext(AuthContext);

  useEffect(() => {
    fetchDailyQuote();
    if (token) {
      fetchFavorites();
    }
  }, [token]);

  const fetchDailyQuote = async () => {
    try {
      const res = await axios.get('http:
      setQuote(res.data);
    } catch (err) {
      console.error('Error fetching quote', err);
    }
  };

  const fetchFavorites = async () => {
    try {
      const res = await axios.get('http:
        headers: { 'x-auth-token': token }
      });
      setFavorites(res.data);
    } catch (err) {
      console.error('Error fetching favorites', err);
    }
  };

  const handleToggleFavorite = async (q) => {
    if (!token) {
      alert('Please login to favorite quotes!');
      return;
    }
    try {
      const res = await axios.post('http:
        { text: q.text, author: q.author },
        { headers: { 'x-auth-token': token } }
      );
      setFavorites(res.data);
    } catch (err) {
      console.error('Error toggling favorite', err);
    }
  };

  const handleShare = async (q) => {
    const shareData = {
      title: 'Quote of the Day',
      text: `"${q.text}" - ${q.author}`,
      url: window.location.href,
    };

    if (navigator.share) {
      try {
        await navigator.share(shareData);
      } catch (err) {
        console.error('Error sharing', err);
      }
    } else {
      await navigator.clipboard.writeText(`"${q.text}" - ${q.author}`);
      alert('Quote copied to clipboard!');
    }
  };

  const isFavorite = quote && favorites.some(f => f.text === quote.text);

  return (
    <div className="home-page">
      <header className="home-header">
        <h1>Quote of the Day</h1>
        <p>Get inspired and start your day with a positive thought.</p>
      </header>
      {quote ? (
        <QuoteCard 
          quote={quote} 
          isFavorite={isFavorite} 
          onToggleFavorite={handleToggleFavorite} 
          onShare={handleShare} 
        />
      ) : (
        <p className="loading">Loading today's inspiration...</p>
      )}
    </div>
  );
};

export default Home;
