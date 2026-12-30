import React, { useState } from "react";
import { Link } from "react-router-dom";

function Cart({ cartItems, changeQuantity, clearCart }) {
  const [showForm, setShowForm] = useState(false);
  const [customerName, setCustomerName] = useState("");
  const [address, setAddress] = useState("");
  const [orderPlaced, setOrderPlaced] = useState(false);

  const totalPrice = cartItems.reduce(
    (total, item) => total + item.price * item.quantity,
    0
  );
  const totalItems = cartItems.reduce(
    (total, item) => total + item.quantity,
    0
  );

  function handlePlaceOrder() {
    if (cartItems.length === 0) {
      alert("Your cart is empty!");
      return;
    }

    setShowForm(true);
  }

  function handleSubmit(event) {
    event.preventDefault();

    if (!customerName.trim() || !address.trim()) {
      alert("Please enter your name and delivery address.");
      return;
    }

    setOrderPlaced(true);
    setShowForm(false);
    clearCart();
  }

  return (
    <div className="cart-container">
      <h1>My Cart</h1>

      {orderPlaced ? (
        <div className="order-success">
          <div className="success-icon">✓</div>
          <h2>Order Placed Successfully!</h2>
          <p>Thank you, {customerName}!</p>
          <p>Your order will be delivered to:</p>
          <p className="delivery-address">{address}</p>
          <Link to="/menu" className="menu-button">
            Continue Shopping
          </Link>
        </div>
      ) : cartItems.length === 0 ? (
        <div className="empty-cart">
          <div className="empty-cart-icon">🛒</div>
          <h2>Your Cart is Empty!</h2>
          <p>You haven't added anything to your cart yet.</p>
          <Link to="/menu" className="menu-button">
            Go to Menu
          </Link>
        </div>
      ) : (
        <div className="cart-content">
          <div className="cart-items">
            {cartItems.map((item) => (
              <div className="cart-item" key={item.id}>
                <img src={item.image} alt={item.name} />
                <div className="cart-details">
                  <h3>{item.name}</h3>
                  <p className="cart-price">₹{item.price}</p>
                  <div className="quantity-controls">
                    <button onClick={() => changeQuantity(item.id, -1)}>
                      -
                    </button>
                    <span>{item.quantity}</span>
                    <button onClick={() => changeQuantity(item.id, 1)}>
                      +
                    </button>
                  </div>
                </div>
                <div className="cart-item-total">
                  <h3>₹{item.price * item.quantity}</h3>
                </div>
              </div>
            ))}
          </div>

          <div className="cart-summary">
            <h2>Order Summary</h2>
            <div className="summary-row">
              <span>Total Items</span>
              <span>{totalItems}</span>
            </div>
            <div className="summary-row">
              <span>Delivery Fee</span>
              <span>Free</span>
            </div>
            <div className="summary-row total-row">
              <span>Total Amount</span>
              <span>₹{totalPrice}</span>
            </div>
            <button className="order-button" onClick={handlePlaceOrder}>
              Place Order
            </button>
            <Link to="/menu" className="continue-shopping">
              Continue Shopping
            </Link>
          </div>
        </div>
      )}

      {showForm && (
        <div className="delivery-form-container">
          <div className="delivery-form">
            <h2>Delivery Details</h2>
            <p>Please enter your delivery information.</p>
            <form onSubmit={handleSubmit}>
              <label>Customer Name</label>
              <input
                type="text"
                placeholder="Enter your name"
                value={customerName}
                onChange={(event) => setCustomerName(event.target.value)}
                required
              />
              <label>Delivery Address</label>
              <textarea
                placeholder="Enter your complete delivery address"
                value={address}
                onChange={(event) => setAddress(event.target.value)}
                rows="4"
                required
              />
              <button type="submit" className="order-button">
                Confirm Order
              </button>
              <button
                type="button"
                className="cancel-button"
                onClick={() => setShowForm(false)}
              >
                Cancel
              </button>
            </form>
          </div>
        </div>
      )}
    </div>
  );
}

export default Cart;
