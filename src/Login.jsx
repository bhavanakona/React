import React, { useState } from "react";
import { useNavigate } from "react-router-dom";
import "./Login.css";

function Login() {
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [message, setMessage] = useState("");
  const navigate = useNavigate();

  const handleLogin = (e) => {
    e.preventDefault();

    // Get all users from localStorage
    const users = JSON.parse(localStorage.getItem("users")) || [];

    // Find user with matching email & password
    const validUser = users.find(
      (u) => u.email === email && u.password === password
    );

    if (validUser) {
      // ✅ Save logged in user in localStorage
      localStorage.setItem("loggedInUser", JSON.stringify(validUser));

      alert(`Welcome back, ${validUser.name}! 🎉`);
      navigate("/cart"); // Redirect to cart page
    } else {
      setMessage("❌ Invalid email or password!");
    }
  };

  return (
    <div className="login-container">
      <div className="login-card">
        <h2>Login</h2>
        <form onSubmit={handleLogin} className="login-form">
          <input
            type="email"
            placeholder="Enter Email"
            value={email}
            onChange={(e) => setEmail(e.target.value)}
            required
          />
          <input
            type="password"
            placeholder="Enter Password"
            value={password}
            onChange={(e) => setPassword(e.target.value)}
            required
          />
          <button type="submit">Login</button>
        </form>
        {message && <p className="message">{message}</p>}
      </div>
    </div>
  );
}

export default Login;
