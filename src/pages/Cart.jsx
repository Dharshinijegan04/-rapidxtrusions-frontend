import { Link, useNavigate } from "react-router-dom"; // 1. Added useNavigate
import { useCart } from "../context/CartContext.jsx";

function Cart() {
  const {
    cart,
    increaseQuantity,
    decreaseQuantity,
    removeFromCart,
  } = useCart();

  const navigate = useNavigate(); // 2. Initialize navigate

  const total = cart.reduce(
    (sum, item) => sum + item.price * item.quantity,
    0
  );

  const totalItems = cart.reduce((sum, item) => sum + item.quantity, 0);

  return (
    <div className="page-container cart-page">
      <div className="shop-header">
        <h1>Your Shopping Cart</h1>
        <p>Review your items and proceed to checkout.</p>
      </div>

      {cart.length === 0 ? (
        <div className="empty-cart">
          <div className="empty-cart-icon">🛒</div>
          <h2>Your cart is empty</h2>
          <p>Looks like you haven't added any products to your cart yet.</p>
          <Link to="/products" className="primary-button" style={{ display: "inline-block", marginTop: "20px" }}>
            Start Shopping
          </Link>
        </div>
      ) : (
        <div className="cart-layout">
          
          {/* Left Side: Cart Items */}
          <div className="cart-items-list">
            <div className="cart-list-header">
              <h2>Items ({totalItems})</h2>
              <Link to="/products" className="continue-shopping-link">
                + Add More
              </Link>
            </div>

            {cart.map((item) => (
              <div className="cart-item" key={item.id}>
                <div className="cart-image-wrapper">
                  <img src={item.image} alt={item.name} className="cart-image" />
                </div>

                <div className="cart-details">
                  <div className="cart-item-header">
                    <h3>{item.name}</h3>
                    <p className="cart-item-price">₹{item.price}</p>
                  </div>

                  <div className="cart-item-actions">
                    <div className="quantity-controls">
                      <button onClick={() => decreaseQuantity(item.id)}>-</button>
                      <span>{item.quantity}</span>
                      <button onClick={() => increaseQuantity(item.id)}>+</button>
                    </div>

                    <p className="cart-item-subtotal">
                      Subtotal: <strong>₹{item.price * item.quantity}</strong>
                    </p>

                    <button
                      className="remove-button"
                      onClick={() => removeFromCart(item.id)}
                    >
                      Remove
                    </button>
                  </div>
                </div>
              </div>
            ))}
          </div>

          {/* Right Side: Order Summary */}
          <div className="cart-summary">
            <h3>Order Summary</h3>
            
            <div className="summary-row">
              <span>Subtotal</span>
              <span>₹{total}</span>
            </div>
            <div className="summary-row">
              <span>Shipping</span>
              <span style={{ color: "var(--primary)", fontWeight: "600" }}>Free</span>
            </div>
            <div className="summary-row">
              <span>Tax</span>
              <span>Calculated at checkout</span>
            </div>

            <div className="summary-divider"></div>

            <div className="summary-row total-row">
              <span>Total</span>
              <span>₹{total}</span>
            </div>

            {/* 3. Replaced alert with navigate */}
            <button
              className="checkout-button"
              onClick={() => navigate("/checkout")}
            >
              Proceed to Checkout
            </button>

            <Link to="/products" className="continue-shopping-link" style={{ display: "block", textAlign: "center", marginTop: "15px" }}>
              Continue Shopping
            </Link>
          </div>

        </div>
      )}
    </div>
  );
}

export default Cart;