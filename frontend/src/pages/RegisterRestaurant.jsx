import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import axios from 'axios';

const RegisterRestaurant = () => {
  const navigate = useNavigate();
  const [loading, setLoading] = useState(false);
  const [success, setSuccess] = useState(false);
  const [error, setError] = useState('');
  const [form, setForm] = useState({
    name: '',
    cuisine: '',
    location: '',
    rating: '',
    imageUrl: '',
    ownerName: '',
    ownerPhone: '',
    ownerEmail: '',
    openingTime: '',
    closingTime: '',
  });

  const handleChange = (e) => {
    setForm({ ...form, [e.target.name]: e.target.value });
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setLoading(true);
    setError('');
    try {
      const payload = {
        name: form.name,
        cuisine: form.cuisine,
        location: form.location,
        rating: parseFloat(form.rating) || 4.0,
        imageUrl: form.imageUrl || 'https://images.unsplash.com/photo-1517248135467-4c7edcad34c4?ixlib=rb-4.0.3&auto=format&fit=crop&w=500&q=60',
        ownerName: form.ownerName,
        ownerPhone: form.ownerPhone,
        ownerEmail: form.ownerEmail,
        openingTime: form.openingTime,
        closingTime: form.closingTime,
      };
      await axios.post('http://localhost:5000/api/restaurants/register', payload);
      setSuccess(true);
    } catch (err) {
      setError(err.response?.data?.message || 'Registration failed. Please try again.');
    } finally {
      setLoading(false);
    }
  };

  if (success) {
    return (
      <div className="auth-page">
        <div className="auth-card" style={{ textAlign: 'center', maxWidth: 500 }}>
          <div style={{ fontSize: '4rem', marginBottom: '1rem' }}>🎉</div>
          <h2 className="auth-title" style={{ color: 'var(--secondary)' }}>Restaurant Registered!</h2>
          <p style={{ color: 'var(--gray-600)', marginBottom: '1.5rem', fontSize: '1.05rem' }}>
            Your restaurant has been submitted successfully. It will appear on the home page shortly.
          </p>
          <button className="btn-full" onClick={() => navigate('/')}>Go to Home</button>
          <button
            className="btn-full"
            style={{ background: 'var(--secondary)', marginTop: '0.75rem' }}
            onClick={() => { setSuccess(false); setForm({ name:'',cuisine:'',location:'',rating:'',imageUrl:'',ownerName:'',ownerPhone:'',ownerEmail:'',openingTime:'',closingTime:'' }); }}
          >
            Register Another
          </button>
        </div>
      </div>
    );
  }

  return (
    <div style={{ maxWidth: 720, margin: '0 auto', padding: '2.5rem 1.5rem', flexGrow: 1 }}>
      <div style={{ textAlign: 'center', marginBottom: '2rem' }}>
        <div style={{ fontSize: '3rem' }}>🏪</div>
        <h1 style={{ fontSize: '2rem', fontWeight: 800, marginTop: '0.5rem' }}>Register Your Restaurant</h1>
        <p style={{ color: 'var(--gray-500)', marginTop: '0.5rem' }}>
          Join Fast Fatehpura and start receiving orders from hungry customers!
        </p>
      </div>

      {error && <div className="alert-error">{error}</div>}

      <form onSubmit={handleSubmit} style={{ background: 'white', borderRadius: 16, boxShadow: '0 2px 20px rgba(0,0,0,0.08)', padding: '2rem', border: '1px solid var(--gray-200)' }}>

        {/* Restaurant Info */}
        <h2 style={{ fontSize: '1.2rem', fontWeight: 700, marginBottom: '1.2rem', paddingBottom: '0.5rem', borderBottom: '2px solid var(--gray-200)', color: 'var(--primary)' }}>
          🍽️ Restaurant Information
        </h2>

        <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '1rem' }}>
          <div className="form-group" style={{ margin: 0 }}>
            <label className="form-label">Restaurant Name *</label>
            <input required name="name" value={form.name} onChange={handleChange} className="form-input" placeholder="e.g. Fatehpura Cafe" />
          </div>
          <div className="form-group" style={{ margin: 0 }}>
            <label className="form-label">Cuisine Type *</label>
            <input required name="cuisine" value={form.cuisine} onChange={handleChange} className="form-input" placeholder="e.g. North Indian • Fast Food" />
          </div>
        </div>

        <div className="form-group" style={{ marginTop: '1rem' }}>
          <label className="form-label">Location / Address *</label>
          <input required name="location" value={form.location} onChange={handleChange} className="form-input" placeholder="e.g. Fatehpura Circle, Near Main Market" />
        </div>

        <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '1rem', marginTop: '1rem' }}>
          <div className="form-group" style={{ margin: 0 }}>
            <label className="form-label">Opening Time</label>
            <input type="time" name="openingTime" value={form.openingTime} onChange={handleChange} className="form-input" />
          </div>
          <div className="form-group" style={{ margin: 0 }}>
            <label className="form-label">Closing Time</label>
            <input type="time" name="closingTime" value={form.closingTime} onChange={handleChange} className="form-input" />
          </div>
        </div>

        <div className="form-group" style={{ marginTop: '1rem' }}>
          <label className="form-label">Restaurant Photo URL <span style={{ color: 'var(--gray-500)', fontSize: '0.85rem' }}>(optional — leave blank for default)</span></label>
          <input name="imageUrl" value={form.imageUrl} onChange={handleChange} className="form-input" placeholder="https://..." />
        </div>

        {/* Owner Info */}
        <h2 style={{ fontSize: '1.2rem', fontWeight: 700, margin: '2rem 0 1.2rem', paddingBottom: '0.5rem', borderBottom: '2px solid var(--gray-200)', color: 'var(--primary)' }}>
          👤 Owner / Contact Information
        </h2>

        <div className="form-group">
          <label className="form-label">Owner Full Name *</label>
          <input required name="ownerName" value={form.ownerName} onChange={handleChange} className="form-input" placeholder="Your full name" />
        </div>

        <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '1rem' }}>
          <div className="form-group" style={{ margin: 0 }}>
            <label className="form-label">Phone Number *</label>
            <input required name="ownerPhone" value={form.ownerPhone} onChange={handleChange} className="form-input" placeholder="e.g. 9876543210" type="tel" />
          </div>
          <div className="form-group" style={{ margin: 0 }}>
            <label className="form-label">Email Address *</label>
            <input required name="ownerEmail" value={form.ownerEmail} onChange={handleChange} className="form-input" placeholder="you@email.com" type="email" />
          </div>
        </div>

        {/* Preview if image URL given */}
        {form.imageUrl && (
          <div style={{ marginTop: '1.5rem' }}>
            <label className="form-label">Image Preview</label>
            <img src={form.imageUrl} alt="Preview" style={{ width: '100%', height: 200, objectFit: 'cover', borderRadius: 12, border: '2px solid var(--gray-200)' }} onError={e => e.target.style.display='none'} />
          </div>
        )}

        <button type="submit" className="btn-full" style={{ marginTop: '2rem', padding: '1rem', fontSize: '1.1rem' }} disabled={loading}>
          {loading ? '⏳ Submitting...' : '🚀 Register My Restaurant'}
        </button>
      </form>
    </div>
  );
};

export default RegisterRestaurant;
