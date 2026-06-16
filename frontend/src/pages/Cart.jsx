import React, { useState } from 'react';
import { useCart } from '../context/CartContext';
import { useAuth } from '../context/AuthContext';
import { Link, useNavigate } from 'react-router-dom';
import axios from 'axios';

const Cart = () => {
  const { cartItems, updateQuantity, removeFromCart, cartTotal } = useCart();
  const { user } = useAuth();
  const navigate = useNavigate();
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState('');

  const handleCheckout = async () => {
    if (!user) { navigate('/login'); return; }
    setLoading(true);
    try {
      const config = { headers: { Authorization: `Bearer ${user.token}` } };
      const orderData = {
        items: cartItems.map(item => ({
          menuItem: item._id,
          name: item.name,
          price: item.price,
          quantity: item.quantity
        })),
        totalAmount: cartTotal + 40,
        deliveryAddress: 'Fatehpura Default Address'
      };
      await axios.post('http://localhost:5000/api/orders', orderData, config);
      alert('🎉 Order Placed Successfully! Your food is on the way!');
      window.location.href = '/';
    } catch (err) {
      setError(err.response?.data?.message || 'Checkout failed. Please try again.');
    } finally {
      setLoading(false);
    }
  };

  if (cartItems.length === 0) {
    return (
      <div className="empty-cart">
        <div style={{fontSize: '5rem', marginBottom: '1rem'}}>🛒</div>
        <h2>Your cart is empty!</h2>
        <p>Looks like you haven't added any delicious food yet.</p>
        <Link to="/" className="btn-pill">Browse Restaurants</Link>
      </div>
    );
  }

  return (
    <div className="page-container">
      <h1 className="page-title">🛒 Your Cart</h1>
      {error && <div className="alert-error">{error}</div>}
      <div className="cart-layout">
        {/* Items */}
        <div className="cart-items">
          {cartItems.map(item => (
            <div key={item._id} className="cart-item">
              <img src={item.imageUrl} alt={item.name} className="cart-item-img" />
              <div className="cart-item-info">
                <div className="cart-item-name">{item.name}</div>
                <div className="cart-item-price">₹{item.price}</div>
              </div>
              <div className="qty-controls">
                <button className="qty-btn" onClick={() => updateQuantity(item._id, -1)}>−</button>
                <span className="qty-num">{item.quantity}</span>
                <button className="qty-btn" onClick={() => updateQuantity(item._id, 1)}>+</button>
              </div>
              <button className="remove-btn" onClick={() => removeFromCart(item._id)}>🗑</button>
            </div>
          ))}
        </div>

        {/* Summary */}
        <div className="order-summary">
          <h2>Order Summary</h2>
          <div className="summary-row"><span>Subtotal</span><span>₹{cartTotal}</span></div>
          <div className="summary-row"><span>Delivery Fee</span><span>₹40</span></div>
          <div className="summary-total"><span>Total</span><span>₹{cartTotal + 40}</span></div>
          <button className="btn-secondary" onClick={handleCheckout} disabled={loading}>
            {loading ? 'Processing...' : user ? '🎉 Place Order' : '🔐 Login to Order'}
          </button>
        </div>
      </div>
    </div>
  );
};

export default Cart;
