import React, { useState, useEffect } from "react";
import { useDispatch, useSelector } from "react-redux";
import {
  removeFromCart,
  incrementQuantity,
  decrementQuantity,
  clearCart,
  addOrder,
} from "./store";
import getCouponDiscount from "./discountutils";
import Confetti from "react-confetti";
import emailjs from "@emailjs/browser";
import QRCode from "react-qr-code";
import { useNavigate } from "react-router-dom";
import "./Cart.css";

/* ✅ Custom Toast Component */
function Toast({ message, type, onClose }) {
  useEffect(() => {
    const timer = setTimeout(onClose, 2000);
    return () => clearTimeout(timer);
  }, [onClose]);

  return (
    <div
      style={{
        position: "fixed",
        top: "20px",
        right: "20px",
        padding: "12px 20px",
        borderRadius: "8px",
        fontWeight: "bold",
        color: "#fff",
        background: type === "success" ? "green" : type === "error" ? "red" : "gray",
        zIndex: 1000,
        boxShadow: "0 2px 10px rgba(0,0,0,0.2)",
      }}
    >
      {message}
    </div>
  );
}

function Cart() {
  const dispatch = useDispatch();
  const navigate = useNavigate();

  // Redux state
  const cartItems = useSelector((state) => state.cart) || [];

  // Logged-in user from localStorage
  const loggedInUser = JSON.parse(localStorage.getItem("loggedInUser"));

  // Local states
  const [discount, setDiscount] = useState(0);
  const [couponCode, setCouponCode] = useState("");
  const [couponResult, setCouponResult] = useState({ isValid: false, discountAmount: 0 });
  const [showConfetti, setShowConfetti] = useState(false);
  const [windowSize, setWindowSize] = useState({ width: 0, height: 0 });
  const [email, setEmail] = useState("");
  const [paymentMethod, setPaymentMethod] = useState("");
  const [isSending, setIsSending] = useState(false);
  const [toast, setToast] = useState(null);
  const showToast = (message, type) => setToast({ message, type });

  // Totals
  const totalPrice = cartItems.reduce((sum, item) => sum + item.price * item.quantity, 0);
  const buttonDiscountAmount = discount ? (totalPrice * discount) / 100 : 0;
  const couponDiscountAmount = couponResult?.discountAmount || 0;
  const finalPrice = totalPrice - buttonDiscountAmount - couponDiscountAmount;

  /* ✅ Coupon Apply */
  const handleApplyCoupon = () => {
    const result = getCouponDiscount(couponCode, totalPrice);
    setCouponResult(result);

    if (result.isValid) {
      setShowConfetti(true);
      setTimeout(() => setShowConfetti(false), 4000);
      showToast(`🎉 Coupon "${couponCode}" applied!`, "success");
    } else {
      showToast("❌ Invalid coupon code", "error");
    }
  };

  /* ✅ Complete Purchase */
  const handleCompletePurchase = (finalTotalPaid) => {
    if (cartItems.length === 0) {
      showToast("⚠️ Cart is empty!", "error");
      return;
    }

    // Redirect to signup if not logged in
    if (!loggedInUser) {
      showToast("⚠️ Please sign up before making a purchase!", "error");
      navigate("/signup", { state: { from: "/cart" } });
      return;
    }

    const purchaseDetails = {
      date: new Date().toLocaleString(),
      items: [...cartItems],
      totalPrice,
      buttonDiscount: discount,
      couponCode: couponResult.isValid ? couponCode : "",
      couponDiscount: couponDiscountAmount,
      finalTotalPaid: finalTotalPaid || finalPrice,
    };

    dispatch(addOrder(purchaseDetails));
    dispatch(clearCart());
    showToast("✅ Purchase completed!", "success");
  };

  /* ✅ Checkout + EmailJS */
  const handleCheckout = () => {
    if (!email) {
      showToast("⚠️ Please enter your email", "error");
      return;
    }
    if (cartItems.length === 0) {
      showToast("⚠️ Cart is empty!", "error");
      return;
    }

    // Redirect to signup if not logged in
    if (!loggedInUser) {
      showToast("⚠️ Please sign up before checkout!", "error");
      navigate("/signup", { state: { from: "/cart" } });
      return;
    }

    setIsSending(true);

    const taxAmount = totalPrice * 0.05;
    const shipping = 50;
    const finalTotal = totalPrice - buttonDiscountAmount - couponDiscountAmount + taxAmount + shipping;

    const templateParams = {
      order_id: Math.floor(Math.random() * 1000000),
      orders: cartItems,
      email,
      cost: `Shipping: 50,
Taxes: ₹${taxAmount.toFixed(2)}
Total: ₹${finalTotal.toFixed(2)}`,
    };

    emailjs
      .send("service_70486b9", "template_dgohk1g", templateParams, "mJtPthlwX8MEjpS8r")
      .then(() => {
        showToast("✅ Order confirmation email sent!", "success");
        handleCompletePurchase(finalTotal);
      })
      .catch((error) => {
        console.error("Failed to send email:", error);
        showToast("❌ Failed to send email. Try again.", "error");
      })
      .finally(() => setIsSending(false));
  };

  /* ✅ Confetti resize */
  useEffect(() => {
    setWindowSize({ width: window.innerWidth, height: window.innerHeight });
    const handleResize = () => setWindowSize({ width: window.innerWidth, height: window.innerHeight });
    window.addEventListener("resize", handleResize);
    return () => window.removeEventListener("resize", handleResize);
  }, []);

  return (
    <div className="cart-page">
      {showConfetti && (
        <Confetti
          width={windowSize.width}
          height={windowSize.height}
          numberOfPieces={500}
          gravity={0.5}
          recycle={false}
        />
      )}

      <h2>🛒 Your Cart</h2>

      <div className="cart-layout">
        {/* LEFT → Cart Items */}
        <div className="cart-left">
          <ul className="cart-items">
            {cartItems.length === 0 ? (
              <p>Your cart is empty</p>
            ) : (
              cartItems.map((item) => (
                <li key={item.id} className="cart-item">
                  <img src={item.image} alt={item.name} className="item-image" />
                  <div className="item-details">
                    <p>
                      {item.name} - ₹{item.price} × {item.quantity} = ₹
                      {(item.price * item.quantity).toFixed(2)}
                    </p>
                    <div className="item-buttons">
                      <button onClick={() => dispatch(incrementQuantity(item))}>+</button>
                      <button onClick={() => dispatch(decrementQuantity(item))}>−</button>
                      <button className="remove-btn" onClick={() => dispatch(removeFromCart(item))}>Remove</button>
                    </div>
                  </div>
                </li>
              ))
            )}
          </ul>
        </div>

        {/* RIGHT → Discounts & Checkout */}
        <div className="cart-right">
          <h3>Total: ₹{totalPrice.toFixed(2)}</h3>

          <h4>Apply Discount:</h4>
          <button className="discount-btn" onClick={() => setDiscount(10)}>10% Off</button>
          <button className="discount-btn" onClick={() => setDiscount(20)}>20% Off</button>
          <button className="discount-btn" onClick={() => setDiscount(30)}>30% Off</button>

          {(discount > 0 || couponResult.isValid) && (
            <p className="discount-info">
              Total Discount: ₹{(buttonDiscountAmount + couponDiscountAmount).toFixed(2)}
            </p>
          )}

          <h3>Final Price: ₹{finalPrice.toFixed(2)}</h3>

          <div className="coupon-container">
            <input
              type="text"
              placeholder="Enter coupon code"
              value={couponCode}
              onChange={(e) => setCouponCode(e.target.value)}
            />
            <button className="apply-btn" onClick={handleApplyCoupon}>Apply Coupon 🎉</button>
          </div>

          <div className="customer-email">
            <label>Email: </label>
            <input type="email" placeholder="Enter your email" value={email} onChange={(e) => setEmail(e.target.value)} />
          </div>

          <div className="payment-method">
            <h4>Select Payment Method:</h4>
            <button className="qr-btn" onClick={() => setPaymentMethod("qr")}>QR Code</button>
            <button className="card-btn" onClick={() => setPaymentMethod("card")}>Card</button>
          </div>

          {paymentMethod === "qr" && (
            <div className="qr-code">
              <QRCode value={`upi://pay?pa=9121790074@axl&pn=MyStore&am=${finalPrice.toFixed(2)}&cu=INR`} size={180} />
            </div>
          )}

          {paymentMethod === "card" && (
            <div className="card-info">
              <p>Enter your card details securely at the next step.</p>
            </div>
          )}

          <div className="cart-actions">
            <button className="checkout-btn" onClick={handleCheckout} disabled={isSending}>
              {isSending ? "Sending..." : "Checkout & Send Email"}
            </button>
            <button className="purchase-btn" onClick={() => handleCompletePurchase()}>
              Complete Purchase
            </button>
            <button className="clear-btn" onClick={() => { if (window.confirm("Clear the cart?")) dispatch(clearCart()); }}>
              Clear Cart
            </button>
          </div>
        </div>
      </div>

      {toast && <Toast message={toast.message} type={toast.type} onClose={() => setToast(null)} />}
    </div>
  );
}

export default Cart;
