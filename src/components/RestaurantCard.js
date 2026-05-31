import React, { useState, useEffect } from 'react';
import { db } from '../firebase';
import { collection, addDoc, query, where, getDocs } from 'firebase/firestore';

function RestaurantCard({ restaurant, onClick, isSelected, user }) {
  const [rating, setRating] = useState(0);
  const [hover, setHover] = useState(0);
  const [avgRating, setAvgRating] = useState(null);
  const [totalRatings, setTotalRatings] = useState(0);
  const [hasRated, setHasRated] = useState(false);

  useEffect(() => {
  setRating(0);
  setHover(0);
  setHasRated(false);
  fetchRatings();
}, [restaurant.id, user]);

  const fetchRatings = async () => {
    const q = query(collection(db, 'ratings'), where('restaurantId', '==', restaurant.id));
    const snapshot = await getDocs(q);
    const ratings = snapshot.docs.map(doc => doc.data().rating);
    if (ratings.length > 0) {
      const avg = ratings.reduce((a, b) => a + b, 0) / ratings.length;
      setAvgRating(avg.toFixed(1));
      setTotalRatings(ratings.length);
    }
    if (user) {
      const userRating = snapshot.docs.find(doc => doc.data().userId === user.uid);
      if (userRating) {
        setHasRated(true);
        setRating(userRating.data().rating);
      }
    }
  };

  const handleRate = async (star) => {
    if (!user) {
      alert('Please login to rate!');
      return;
    }
    if (hasRated) {
      alert('You have already rated this restaurant!');
      return;
    }
    setRating(star);
    setHasRated(true);
    await addDoc(collection(db, 'ratings'), {
      restaurantId: restaurant.id,
      rating: star,
      userId: user.uid,
      userName: user.displayName,
    });
    fetchRatings();
  };

  return (
    <div
      onClick={onClick}
      style={{
        backgroundColor: isSelected ? '#fff3ee' : 'white',
        border: isSelected ? '2px solid #ff6b35' : '2px solid #eee',
        borderRadius: '10px',
        padding: '15px',
        marginBottom: '10px',
        cursor: 'pointer',
      }}
    >  
        
          <h3 style={{ margin: '0 0 5px 0', color: '#333' }}>
        
        <a
          href={'https://www.google.com/maps/dir/?api=1&destination=' + restaurant.lat + ',' + restaurant.lng}
          target="_blank"
          rel="noopener noreferrer"
          style={{ color: '#333', textDecoration: 'underline' }}
          onClick={e => e.stopPropagation()}
        >
          {restaurant.name}
        </a>
      </h3>
      <p style={{ margin: '0 0 3px 0', color: '#888', fontSize: '14px' }}>{restaurant.cuisine}</p>
      <p style={{ margin: '0 0 8px 0', color: '#ff6b35', fontWeight: 'bold', fontSize: '14px' }}>{restaurant.priceRange}</p>

      <div onClick={e => e.stopPropagation()}>
        <div style={{ display: 'flex', gap: '4px', marginBottom: '4px' }}>
          {[1, 2, 3, 4, 5].map(star => (
            <span
              key={star}
              onClick={() => handleRate(star)}
              onMouseEnter={() => !hasRated && setHover(star)}
              onMouseLeave={() => !hasRated && setHover(0)}
              style={{
                fontSize: '22px',
                cursor: hasRated ? 'default' : 'pointer',
                color: star <= (hover || rating) ? '#ff6b35' : '#ddd',
                opacity: hasRated ? 0.7 : 1,
              }}
            >
              ★
            </span>
          ))}
        </div>
        {avgRating && (
          <p style={{ margin: 0, fontSize: '12px', color: '#888' }}>
            {avgRating} ⭐ ({totalRatings} ratings)
          </p>
        )}
        {hasRated && (
          <p style={{ margin: '4px 0 0 0', fontSize: '12px', color: '#ff6b35' }}>
            You rated this restaurant!
          </p>
        )}
      </div>
    </div>
  );
}

export default RestaurantCard;