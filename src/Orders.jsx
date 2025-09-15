import React, { useState } from "react";
import { useSelector } from "react-redux";
import "./Orders.css"; // import CSS

function Orders() {
  const orders = useSelector((state) => state.orders);

  if (!orders?.length) {
    return <p className="no-orders">No past orders found.</p>;
  }

  return (
    <div className="orders-container">
      <h1 className="orders-title">Orders History</h1>

      {orders.map((purchase, index) => {
        const buttonDiscountAmount = purchase.buttonDiscount
          ? (purchase.totalPrice * purchase.buttonDiscount) / 100
          : 0;
        const couponDiscountAmount = purchase.couponDiscount || 0;
        const totalPaid =
          purchase.totalPrice - buttonDiscountAmount - couponDiscountAmount;

        const [isHovered, setIsHovered] = useState(false);

        return (
          <div
            key={purchase.id || purchase.date}
            className={`order-card ${isHovered ? "hovered" : ""}`}
            onMouseEnter={() => setIsHovered(true)}
            onMouseLeave={() => setIsHovered(false)}
          >
            <h1 className="order-number">Order# {index + 1}</h1>

            <h3 className="order-date">
              <strong>Date:</strong> {purchase.date}
            </h3>

            <h3 className="order-total">
              <strong>Total Amount:</strong> ₹{purchase.totalPrice.toFixed(2)}
            </h3>

            {buttonDiscountAmount > 0 && (
              <p className="button-discount">
                <strong>Button Discount ({purchase.buttonDiscount}%):</strong> -₹
                {buttonDiscountAmount.toFixed(2)}
              </p>
            )}

            {couponDiscountAmount > 0 && (
              <p className="coupon-discount">
                <strong>Coupon Discount ({purchase.couponCode}):</strong> -₹
                {couponDiscountAmount.toFixed(2)}
              </p>
            )}

            <h3 className="total-paid">
              <strong>Total Paid:</strong> ₹{totalPaid.toFixed(2)}
            </h3>

            <div className="items-list">
              {purchase.items?.map((item) => (
                <div key={item.id || item.name} className="item-row">
                  <img src={item.image} alt={item.name} className="item-image" />
                  <span className="item-name">
                    {item.name} – ₹{item.price.toFixed(2)} × {item.quantity}
                  </span>
                </div>
              ))}
            </div>
          </div>
        );
      })}
    </div>
  );
}

export default Orders;
