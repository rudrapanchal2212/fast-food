import React, { useEffect, useState } from 'react';
import { Link } from 'react-router-dom';
import axios from 'axios';

const Home = () => {
  const [restaurants, setRestaurants] = useState([]);
  const [loading, setLoading] = useState(true);
  const [fetchError, setFetchError] = useState('');

  useEffect(() => {
    const fetchRestaurants = async () => {
      try {
        const res = await axios.get('http://localhost:5000/api/restaurants');
        // Ensure we always set an array
        const data = Array.isArray(res.data) ? res.data : [];
        setRestaurants(data);
      } catch (error) {
        console.error('Failed to fetch restaurants:', error);
        setFetchError('Could not load restaurants. Is the backend running?');
        setRestaurants([]);
      } finally {
        setLoading(false);
      }
    };
    fetchRestaurants();
  }, []);

  return (
    <main style={{flexGrow: 1}}>
      {/* Hero */}
      <section className="hero">
        <h2>Delicious Food,<br/>Delivered Fast 🚀</h2>
        <p>Order from your favorite Fatehpura restaurants with just a few taps.</p>
        <button className="hero-btn">Explore Restaurants</button>
      </section>

      {/* Restaurants */}
      <section className="section">
        <h3 className="section-title">Featured Restaurants</h3>
        {loading ? (
          <div className="loading-text">Loading restaurants... 🍽️</div>
        ) : fetchError ? (
          <div className="loading-text" style={{color:'var(--red-500)'}}>{fetchError}</div>
        ) : restaurants.length === 0 ? (
          <div className="loading-text">No restaurants found. Please check that the backend is running.</div>
        ) : (
          <div className="restaurants-grid">
            {restaurants.map((restaurant) => (
              <Link to={`/restaurant/${restaurant._id}`} key={restaurant._id} className="restaurant-card">
                <div className="restaurant-card-img">
                  <img src={restaurant.imageUrl} alt={restaurant.name} />
                  <span className="delivery-badge">30–40 min</span>
                </div>
                <div className="restaurant-card-body">
                  <h4>{restaurant.name}</h4>
                  <p>{restaurant.cuisine}</p>
                  <div className="restaurant-card-footer">
                    <span className="badge-green">★ {restaurant.rating}</span>
                    <span className="badge-location">📍 {restaurant.location}</span>
                  </div>
                </div>
              </Link>
            ))}
          </div>
        )}
      </section>
    </main>
  );
};

export default Home;
