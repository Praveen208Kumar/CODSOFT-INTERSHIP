import { useState, useEffect, useContext } from 'react';
import axios from 'axios';
import { AuthContext } from '../context/AuthContext';
import QuoteCard from '../components/QuoteCard';
import { Navigate } from 'react-router-dom';

const Favorites = () => {
  const [favorites, setFavorites] = useState([]);
  const { token, loading } = useContext(AuthContext);

  useEffect(() => {
    if (token) {
      fetchFavorites();
    }
  }, [token]);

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
      title: 'Inspiring Quote',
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

  if (loading) return <div>Loading...</div>;
  if (!token) return <Navigate to="/login" />;

  return (
    <div className="favorites-page">
      <h1>Your Favorite Quotes</h1>
      {favorites.length > 0 ? (
        <div className="favorites-grid">
          {favorites.map((q, index) => (
            <QuoteCard 
              key={index}
              quote={q} 
              isFavorite={true} 
              onToggleFavorite={handleToggleFavorite} 
              onShare={handleShare} 
            />
          ))}
        </div>
      ) : (
        <p className="no-favorites">You haven't saved any quotes yet.</p>
      )}
    </div>
  );
};

export default Favorites;
