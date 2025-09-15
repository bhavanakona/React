import React, { useState } from "react";
import "./Home.css";

function Home() {
  const [search, setSearch] = useState("");

  const handleSearch = (e) => {
    e.preventDefault();
    alert(`Searching for: ${search}`);
  };

  const restaurants = [
    { name: "Green Garden", image: "/greengardens.jpg" },
    { name: "Spicy Hub", image: "/spicyhub.png" },
    { name: "Juice Corner", image: "/juicecorner.jpg" },
    { name: "Sweet Tooth", image: "/sweet.jpg" },
    { name: "The Food Plaza", image: "/food plaza.jpg" },
    { name: "Tasty Treats", image: "/tasty.jpg" },
    { name: "Veggie Delight", image: "/veg.jpg" },
    { name: "Grill House", image: "/grill house.png" },
    { name: "Burger Hub", image: "/spicyhub.png" },
    { name: "Dessert Hub", image: "/dessert hub.jpg" },
    { name: "Fruit Factory", image: "/fruit factory.png" },
    { name: "Snack Shack", image: "/snack.png" },
    { name: "Global Eats", image: "/global.png" },
  ];

  return (
    <div className="home-container">
      {/* Search Bar */}
      <form className="search-bar" onSubmit={handleSearch}>
        <input
          type="text"
          placeholder="Search for delicious food..."
          value={search}
          onChange={(e) => setSearch(e.target.value)}
        />
        <button type="submit">Search</button>
      </form>

      {/* Hero Section */}
      <div className="hero-section">
        <img
          src="https://images.unsplash.com/photo-1600891964599-f61ba0e24092?w=1600"
          alt="Delicious Food"
          className="hero-image"
        />
        <div className="hero-text">
          <h1>Welcome to Delight Foods 🍴</h1>
          <p>Fresh Vegetables, Juicy Non-Veg, Tasty Chocolates & More!</p>
        </div>
      </div>

      {/* Restaurants Section */}
      <div className="restaurants-container">
        <h2 className="restaurants-heading">🍽 Our Restaurants</h2>
        <p className="restaurants-subtitle">
          Choose from the best food places around you
        </p>
        <div className="restaurants-section">
          {restaurants.map((rest) => (
            <div key={rest.name} className="restaurant-card">
              <img src={rest.image} alt={rest.name} />
              <p>{rest.name}</p>
            </div>
          ))}
        </div>
      </div>

      {/* Info Section */}
      <div className="info-section">
        <div className="info-card">
          <h2>ℹ️ About Us</h2>
          <p>
            At <b>Delight Foods</b>, we believe good food is the key to
            happiness. We bring you farm-fresh vegetables, delicious recipes,
            and irresistible treats. Our goal is simple: <i>serve happiness on every plate</i>. 🥗🍗🍫
          </p>
        </div>

        <div className="info-card">
          <h2>📞 Contact Us</h2>
          <p>We’d love to hear from you!</p>
          <ul>
            <li>
              Email: <a href="mailto:support@delightfoods.com">support@delightfoods.com</a>
            </li>
            <li>
              Phone: <a href="tel:+919876543210">+91 98765 43210</a>
            </li>
            <li>
              Address: <a href="https://www.google.com/maps/search/?api=1&query=123+Food+Street,+Tasty+City,+India" target="_blank" rel="noopener noreferrer">
                123 Food Street, Tasty City, India
              </a>
            </li>
          </ul>
        </div>
      </div>
    </div>
  );
}

export default Home;
