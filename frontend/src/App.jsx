import React from 'react';
import { Routes, Route } from 'react-router-dom';
import Navbar from './components/Navbar';
import Home from './pages/Home';
import RestaurantDetails from './pages/RestaurantDetails';
import Cart from './pages/Cart';
import Login from './pages/Login';
import Register from './pages/Register';
import RegisterRestaurant from './pages/RegisterRestaurant';
import { CartProvider } from './context/CartContext';
import { AuthProvider } from './context/AuthContext';

function App() {
  return (
    <AuthProvider>
      <CartProvider>
        <div style={{display:'flex', flexDirection:'column', minHeight:'100vh'}}>
          <Navbar />
          <Routes>
            <Route path="/" element={<Home />} />
            <Route path="/login" element={<Login />} />
            <Route path="/register" element={<Register />} />
            <Route path="/register-restaurant" element={<RegisterRestaurant />} />
            <Route path="/restaurant/:id" element={<RestaurantDetails />} />
            <Route path="/cart" element={<Cart />} />
          </Routes>
          <footer className="footer">
            <p>© {new Date().getFullYear()} Fast Fatehpura — Delivering Happiness 🍔</p>
          </footer>
        </div>
      </CartProvider>
    </AuthProvider>
  );
}

export default App;
