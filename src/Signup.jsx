import React, { useState } from "react";
import { useNavigate } from "react-router-dom";
import "./Signup.css";

function Signup() {
  const [formData, setFormData] = useState({
    name: "",
    email: "",
    password: "",
    confirmPassword: "",
  });

  const [message, setMessage] = useState("");
  const navigate = useNavigate();

  const handleChange = (e) => {
    const { name, value } = e.target;
    setFormData({ ...formData, [name]: value });
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    const { name, email, password, confirmPassword } = formData;

    // 1. All fields required
    if (!name || !email || !password || !confirmPassword) {
      setMessage("⚠️ All fields are required!");
      return;
    }

    // 2. Name validation
    if (name.length < 3) {
      setMessage("⚠️ Name must be at least 3 characters long!");
      return;
    }

    // 3. Email validation
    const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    if (!emailRegex.test(email)) {
      setMessage("❌ Please enter a valid email address!");
      return;
    }

    // 4. Password strength
    const passwordRegex = /^(?=.*[A-Za-z])(?=.*\d).{6,}$/;
    if (!passwordRegex.test(password)) {
      setMessage(
        "❌ Password must be at least 6 characters and contain letters & numbers!"
      );
      return;
    }

    // 5. Confirm password
    if (password !== confirmPassword) {
      setMessage("❌ Passwords do not match!");
      return;
    }

    // 6. Check duplicate email
    const users = JSON.parse(localStorage.getItem("users")) || [];
    const userExists = users.find((u) => u.email === email);

    if (userExists) {
      setMessage("⚠️ Account with this email already exists!");
      return;
    }

    // 7. Save new user
    users.push({ name, email, password });
    localStorage.setItem("users", JSON.stringify(users));

    setMessage("✅ Account created successfully! Redirecting to login...");

    // Redirect after 1.5s
    setTimeout(() => {
      navigate("/login");
    }, 1500);

    // Clear form
    setFormData({ name: "", email: "", password: "", confirmPassword: "" });
  };

  return (
    <div className="signup-page">
      <div className="signup-card">
        <h2>Create Account</h2>
        <form onSubmit={handleSubmit} className="signup-form">
          <input
            type="text"
            name="name"
            placeholder="Full Name"
            value={formData.name}
            onChange={handleChange}
          />

          <input
            type="email"
            name="email"
            placeholder="Email Address"
            value={formData.email}
            onChange={handleChange}
          />

          <input
            type="password"
            name="password"
            placeholder="Password"
            value={formData.password}
            onChange={handleChange}
          />

          <input
            type="password"
            name="confirmPassword"
            placeholder="Confirm Password"
            value={formData.confirmPassword}
            onChange={handleChange}
          />

          <button type="submit">Sign Up</button>
        </form>
        {message && <p className="message">{message}</p>}
      </div>
    </div>
  );
}

export default Signup;
