import React from 'react';
import { BrowserRouter, Link, Route, Routes } from 'react-router-dom';
import { useSelector } from 'react-redux';
import { ToastContainer } from 'react-toastify';
import 'react-toastify/dist/ReactToastify.css';

import Home from './Home';
import Veg from './Veg';
import Nonveg from './Nonveg';
import SoftDrink from './SoftDrinks';
import Chocolate from './Chocolate';
import Signup from './Signup';
import Cart from './Cart';
import Orders from './Orders';

import './App.css'; // Import separate CSS
import Login from './Login';

function App() {
  const cartItems = useSelector((state) => state.cart) ?? [];
  const cartCount = Array.isArray(cartItems)
    ? cartItems.reduce((sum, item) => sum + (item.quantity || 0), 0)
    : 0;

  const menuItems = [
    { name: "🏠 Home", path: "/" },
    { name: "🥦 Veg", path: "/veg" },
    { name: "🍗 Nonveg", path: "/nonveg" },
    { name: "🍹 SoftDrinks", path: "/softdrinks" },
    { name: "🍫 Chocolate", path: "/chocolate" },
    { name: "✍ Signup", path: "/signup" },
    { name: `🛒 Cart ${cartCount}`, path: "/cart" },
    { name: "📦 Orders", path: "/orders" },
    { name: "login", path: "/login" },
  ];

  return (
    <BrowserRouter>
      {/* Navbar */}
      <header className="navbar">
        <div className="logo">
          <img 
            src="/delicious food.jpg" 
            alt="Delight Foods Logo" 
            className="logo-img" 
          />
          <span>Delight Foods</span>
        </div>
        <nav className="nav-links">
          {menuItems.map((item, index) => (
            <Link key={index} to={item.path} className="nav-link">
              {item.name}
            </Link>
          ))}
        </nav>
      </header>

      {/* Page Content */}
      <div className="page-content">
        <Routes>
          <Route path="/" element={<Home />} />
          <Route path="/veg" element={<Veg />} />
          <Route path="/nonveg" element={<Nonveg />} />
          <Route path="/softdrinks" element={<SoftDrink />} />
          <Route path="/chocolate" element={<Chocolate />} />
          <Route path="/signup" element={<Signup />} />
          <Route path="/cart" element={<Cart />} />
          <Route path="/orders" element={<Orders />} />
          <Route path="/login" element={<Login />} />
        </Routes>
      </div>

      {/** Toast Container for notifications */}
      <ToastContainer position="top-right" autoClose={2000} />
    </BrowserRouter>
  );
}

export default App;
