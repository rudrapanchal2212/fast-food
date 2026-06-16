import React, { useEffect, useState } from 'react';
import { useParams } from 'react-router-dom';
import axios from 'axios';
import { useCart } from '../context/CartContext';

const RestaurantDetails = () => {
  const { id } = useParams();
  const { addToCart } = useCart();
  const [restaurant, setRestaurant] = useState(null);
  const [menuItems, setMenuItems] = useState([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const fetchDetails = async () => {
      try {
        const [restRes, menuRes] = await Promise.all([
          axios.get(`http://localhost:5000/api/restaurants/${id}`),
          axios.get(`http://localhost:5000/api/restaurants/${id}/menu`)
        ]);
        setRestaurant(restRes.data);
        setMenuItems(menuRes.data);
      } catch (error) {
        console.error('Failed to fetch details:', error);
      } finally {
        setLoading(false);
      }
    };
    fetchDetails();
  }, [id]);

  if (loading) return <div className="loading-text" style={{paddingTop: '5rem'}}>Loading menu... 🍽️</div>;
  if (!restaurant) return <div className="not-found">Restaurant not found 😢</div>;

  return (
    <div className="section" style={{flexGrow: 1}}>
      {/* Restaurant Header */}
      <div className="restaurant-header-card">
        <div className="restaurant-hero-img">
          <img src={restaurant.imageUrl} alt={restaurant.name} />
          <div className="restaurant-hero-overlay">
            <div>
              <h1>{restaurant.name}</h1>
              <p>{restaurant.cuisine}</p>
            </div>
          </div>
        </div>
        <div className="restaurant-info-bar">
          <span className="location">📍 {restaurant.location}</span>
          <div className="badge-row">
            <span className="badge-green">★ {restaurant.rating}</span>
            <span className="badge-blue">⏱ 30–40 min</span>
          </div>
        </div>
      </div>

      {/* Menu */}
      <h2 className="menu-title">Menu</h2>
      {menuItems.length === 0 ? (
        <p style={{color: 'var(--gray-500)'}}>No menu items available yet.</p>
      ) : (
        <div className="menu-grid">
          {menuItems.map(item => (
            <div key={item._id} className="menu-item-card">
              <img src={item.imageUrl} alt={item.name} className="menu-item-img" />
              <div className="menu-item-body">
                <div>
                  <div className="menu-item-name">{item.name}</div>
                  <div className="menu-item-desc">{item.description}</div>
                </div>
                <div className="menu-item-footer">
                  <span className="menu-item-price">₹{item.price}</span>
                  <button className="btn-primary" onClick={() => addToCart(item)}>
                    + Add to Cart
                  </button>
                </div>
              </div>
            </div>
          ))}
        </div>
      )}
    </div>
  );
};

export default RestaurantDetails;
