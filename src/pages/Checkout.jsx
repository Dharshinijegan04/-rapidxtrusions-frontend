import { useState, useMemo, useEffect } from "react";
import { Link, useNavigate } from "react-router-dom";
import { useCart } from "../context/CartContext.jsx";

// --- Constants ---
const FREE_SHIPPING_THRESHOLD = 999;
const SHIPPING_FEE = 79;
const GST_RATE = 0.18; // 18% GST

function Checkout() {
  const navigate = useNavigate();
  const { cart, clearCart } = useCart();

  const [step, setStep] = useState(1); // 1 = Address, 2 = Payment, 3 = Success
  const [customer, setCustomer] = useState({
    name: "",
    email: "",
    phone: "",
    address: "",
    city: "",
    state: "",
    pincode: "",
  });

  const [deliveryMethod, setDeliveryMethod] = useState("standard");
  const [paymentMethod, setPaymentMethod] = useState("cod");
  const [coupon, setCoupon] = useState("");
  const [couponApplied, setCouponApplied] = useState(null);
  const [couponError, setCouponError] = useState("");

  const [errors, setErrors] = useState({});
  const [touched, setTouched] = useState({});
  const [serverError, setServerError] = useState("");
  const [submitting, setSubmitting] = useState(false);

  const isLoggedIn = localStorage.getItem("isLoggedIn") === "true";

  // -------- Auth guard --------
  useEffect(() => {
    if (!isLoggedIn) {
      navigate("/login", {
        replace: true,
        state: { message: "Please sign in to continue to checkout." },
      });
    }
  }, [isLoggedIn, navigate]);

  // -------- Prefill from saved user --------
  useEffect(() => {
    const saved = localStorage.getItem("user");
    if (saved) {
      try {
        const user = JSON.parse(saved);
        setCustomer((prev) => ({
          ...prev,
          name: user.name || prev.name,
          email: user.email || prev.email,
          phone: user.phone || prev.phone,
        }));
      } catch {
        /* ignore malformed */
      }
    }
  }, []);

  // -------- Derived totals --------
  const subtotal = useMemo(
    () => cart.reduce((sum, item) => sum + item.price * item.quantity, 0),
    [cart]
  );

  const shipping = useMemo(() => {
    if (deliveryMethod === "express") return 149;
    if (deliveryMethod === "standard") {
      return subtotal >= FREE_SHIPPING_THRESHOLD ? 0 : SHIPPING_FEE;
    }
    return 0; // pickup
  }, [deliveryMethod, subtotal]);

  const discount = couponApplied?.amount || 0;
  const taxableAmount = Math.max(subtotal - discount, 0);
  const gst = Math.round(taxableAmount * GST_RATE);
  const grandTotal = taxableAmount + shipping + gst;

  // -------- Validation --------
  const validateField = (name, value) => {
    switch (name) {
      case "name":
        if (!value.trim()) return "Full name is required.";
        if (value.trim().length < 2) return "Name is too short.";
        return "";
      case "email":
        if (!value.trim()) return "Email is required.";
        if (!/^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/.test(value))
          return "Enter a valid email.";
        return "";
      case "phone":
        if (!value.trim()) return "Phone is required.";
        if (!/^[6-9]\d{9}$/.test(value))
          return "Enter a valid 10-digit mobile number.";
        return "";
      case "address":
        if (!value.trim()) return "Address is required.";
        if (value.trim().length < 10) return "Address looks too short.";
        return "";
      case "city":
        if (!value.trim()) return "City is required.";
        return "";
      case "state":
        if (!value.trim()) return "State is required.";
        return "";
      case "pincode":
        if (!value.trim()) return "PIN code is required.";
        if (!/^\d{6}$/.test(value)) return "Enter a valid 6-digit PIN code.";
        return "";
      default:
        return "";
    }
  };

  const handleChange = (e) => {
    const { name, value } = e.target;
    setCustomer((prev) => ({ ...prev, [name]: value }));
    setServerError("");
    if (touched[name]) {
      setErrors((prev) => ({ ...prev, [name]: validateField(name, value) }));
    }
  };

  const handleBlur = (e) => {
    const { name, value } = e.target;
    setTouched((prev) => ({ ...prev, [name]: true }));
    setErrors((prev) => ({ ...prev, [name]: validateField(name, value) }));
  };

  const validateAll = () => {
    const newErrors = {};
    Object.keys(customer).forEach((key) => {
      const msg = validateField(key, customer[key]);
      if (msg) newErrors[key] = msg;
    });
    setErrors(newErrors);
    setTouched(
      Object.keys(customer).reduce((acc, k) => ({ ...acc, [k]: true }), {})
    );
    return Object.keys(newErrors).length === 0;
  };

  // -------- Coupon --------
  const COUPONS = {
    RAPID10: { type: "percent", value: 10, maxDiscount: 500, label: "10% off" },
    FIRST100: { type: "flat", value: 100, label: "₹100 off" },
  };

  const handleApplyCoupon = () => {
    setCouponError("");
    const code = coupon.trim().toUpperCase();
    if (!code) {
      setCouponError("Enter a coupon code.");
      return;
    }
    const found = COUPONS[code];
    if (!found) {
      setCouponError("Invalid coupon code.");
      return;
    }
    let amount = 0;
    if (found.type === "percent") {
      amount = Math.round((subtotal * found.value) / 100);
      if (found.maxDiscount) amount = Math.min(amount, found.maxDiscount);
    } else {
      amount = found.value;
    }
    setCouponApplied({ code, amount, label: found.label });
    setCouponError("");
  };

  const removeCoupon = () => {
    setCouponApplied(null);
    setCoupon("");
  };

  // -------- Steps --------
  const goToPayment = (e) => {
    e.preventDefault();
    if (!validateAll()) {
      const firstErr = document.querySelector(".input-error");
      firstErr?.scrollIntoView({ behavior: "smooth", block: "center" });
      return;
    }
    setStep(2);
    window.scrollTo({ top: 0, behavior: "smooth" });
  };

  const placeOrder = async () => {
    setSubmitting(true);
    setServerError("");

    try {
      const orderPayload = {
        customer,
        items: cart.map((i) => ({
          id: i.id,
          name: i.name,
          price: i.price,
          quantity: i.quantity,
        })),
        deliveryMethod,
        paymentMethod,
        coupon: couponApplied?.code || null,
        subtotal,
        shipping,
        gst,
        discount,
        total: grandTotal,
      };

      // TODO: connect to Spring Boot
      // const token = localStorage.getItem("token");
      // const res = await fetch("http://localhost:8080/api/orders", {
      //   method: "POST",
      //   headers: {
      //     "Content-Type": "application/json",
      //     Authorization: `Bearer ${token}`,
      //   },
      //   body: JSON.stringify(orderPayload),
      // });
      // if (!res.ok) throw new Error("Order placement failed");
      // const data = await res.json();
      // const orderId = data.orderId;

      await new Promise((r) => setTimeout(r, 900));

      const mockOrderId = "RX" + Date.now().toString().slice(-8);

      clearCart?.();
      setStep(3);

      // Optional: redirect to order confirmation page
      // navigate(`/orders/${mockOrderId}`);
    } catch (err) {
      setServerError(err.message || "Could not place order. Try again.");
    } finally {
      setSubmitting(false);
    }
  };

  // -------- Guards --------
  if (!isLoggedIn) return null;

  if (cart.length === 0 && step !== 3) {
    return (
      <div className="page-container empty-checkout">
        <div className="empty-icon">🛒</div>
        <h1>Your Cart Is Empty</h1>
        <p>Add products before proceeding to checkout.</p>
        <Link to="/products" className="auth-button">
          Explore Products
        </Link>
      </div>
    );
  }

  if (step === 3) {
    return (
      <div className="page-container order-success">
        <div className="success-icon">✅</div>
        <h1>Order Placed Successfully!</h1>
        <p>
          Thank you, <strong>{customer.name || "Customer"}</strong>. We've
          received your order and will email confirmation to{" "}
          <strong>{customer.email}</strong>.
        </p>
        <div className="success-actions">
          <Link to="/my-orders" className="auth-button">
            View My Orders
          </Link>
          <Link to="/products" className="secondary-button">
            Continue Shopping
          </Link>
        </div>
      </div>
    );
  }

  // -------- Render --------
  return (
    <div className="page-container checkout-page">

      <div className="checkout-heading">
        <h1>Checkout</h1>
        <p>Complete your order in a few quick steps.</p>
      </div>

      {/* Progress */}
      <div className="checkout-steps" aria-label="Checkout progress">
        <div className={`step ${step >= 1 ? "active" : ""}`}>
          <span>1</span> Delivery
        </div>
        <div className={`step ${step >= 2 ? "active" : ""}`}>
          <span>2</span> Payment
        </div>
        <div className={`step ${step >= 3 ? "active" : ""}`}>
          <span>3</span> Confirm
        </div>
      </div>

      <div className="checkout-layout">

        {/* LEFT — FORM */}
        <div className="checkout-form-wrapper">

          {step === 1 && (
            <>
              <h2>Delivery Information</h2>

              <form onSubmit={goToPayment} noValidate>
                <div className="form-group">
                  <label htmlFor="name">Full Name</label>
                  <input
                    id="name"
                    type="text"
                    name="name"
                    placeholder="Enter your full name"
                    value={customer.name}
                    onChange={handleChange}
                    onBlur={handleBlur}
                    className={touched.name && errors.name ? "input-error" : ""}
                    autoComplete="name"
                  />
                  {touched.name && errors.name && (
                    <span className="field-error">{errors.name}</span>
                  )}
                </div>

                <div className="form-row">
                  <div className="form-group">
                    <label htmlFor="email">Email</label>
                    <input
                      id="email"
                      type="email"
                      name="email"
                      placeholder="you@example.com"
                      value={customer.email}
                      onChange={handleChange}
                      onBlur={handleBlur}
                      className={
                        touched.email && errors.email ? "input-error" : ""
                      }
                      autoComplete="email"
                    />
                    {touched.email && errors.email && (
                      <span className="field-error">{errors.email}</span>
                    )}
                  </div>

                  <div className="form-group">
                    <label htmlFor="phone">Phone</label>
                    <input
                      id="phone"
                      type="tel"
                      name="phone"
                      placeholder="10-digit mobile"
                      value={customer.phone}
                      onChange={handleChange}
                      onBlur={handleBlur}
                      maxLength={10}
                      className={
                        touched.phone && errors.phone ? "input-error" : ""
                      }
                      autoComplete="tel"
                    />
                    {touched.phone && errors.phone && (
                      <span className="field-error">{errors.phone}</span>
                    )}
                  </div>
                </div>

                <div className="form-group">
                  <label htmlFor="address">Delivery Address</label>
                  <textarea
                    id="address"
                    name="address"
                    placeholder="House number, building, street, area"
                    value={customer.address}
                    onChange={handleChange}
                    onBlur={handleBlur}
                    rows={3}
                    className={
                      touched.address && errors.address ? "input-error" : ""
                    }
                    autoComplete="street-address"
                  />
                  {touched.address && errors.address && (
                    <span className="field-error">{errors.address}</span>
                  )}
                </div>

                <div className="form-row">
                  <div className="form-group">
                    <label htmlFor="city">City</label>
                    <input
                      id="city"
                      type="text"
                      name="city"
                      placeholder="City"
                      value={customer.city}
                      onChange={handleChange}
                      onBlur={handleBlur}
                      className={
                        touched.city && errors.city ? "input-error" : ""
                      }
                      autoComplete="address-level2"
                    />
                    {touched.city && errors.city && (
                      <span className="field-error">{errors.city}</span>
                    )}
                  </div>

                  <div className="form-group">
                    <label htmlFor="state">State</label>
                    <input
                      id="state"
                      type="text"
                      name="state"
                      placeholder="State"
                      value={customer.state}
                      onChange={handleChange}
                      onBlur={handleBlur}
                      className={
                        touched.state && errors.state ? "input-error" : ""
                      }
                      autoComplete="address-level1"
                    />
                    {touched.state && errors.state && (
                      <span className="field-error">{errors.state}</span>
                    )}
                  </div>

                  <div className="form-group">
                    <label htmlFor="pincode">PIN Code</label>
                    <input
                      id="pincode"
                      type="text"
                      name="pincode"
                      placeholder="6-digit"
                      value={customer.pincode}
                      onChange={handleChange}
                      onBlur={handleBlur}
                      maxLength={6}
                      className={
                        touched.pincode && errors.pincode ? "input-error" : ""
                      }
                      autoComplete="postal-code"
                    />
                    {touched.pincode && errors.pincode && (
                      <span className="field-error">{errors.pincode}</span>
                    )}
                  </div>
                </div>

                <h3>Delivery Method</h3>
                <div className="radio-group">
                  <label className="radio-card">
                    <input
                      type="radio"
                      name="delivery"
                      value="standard"
                      checked={deliveryMethod === "standard"}
                      onChange={() => setDeliveryMethod("standard")}
                    />
                    <div>
                      <strong>Standard (3–5 days)</strong>
                      <span>
                        {subtotal >= FREE_SHIPPING_THRESHOLD
                          ? "FREE"
                          : `₹${SHIPPING_FEE}`}
                      </span>
                    </div>
                  </label>

                  <label className="radio-card">
                    <input
                      type="radio"
                      name="delivery"
                      value="express"
                      checked={deliveryMethod === "express"}
                      onChange={() => setDeliveryMethod("express")}
                    />
                    <div>
                      <strong>Express (1–2 days)</strong>
                      <span>₹149</span>
                    </div>
                  </label>

                  <label className="radio-card">
                    <input
                      type="radio"
                      name="delivery"
                      value="pickup"
                      checked={deliveryMethod === "pickup"}
                      onChange={() => setDeliveryMethod("pickup")}
                    />
                    <div>
                      <strong>Store Pickup</strong>
                      <span>FREE</span>
                    </div>
                  </label>
                </div>

                <button type="submit" className="auth-button">
                  Continue to Payment →
                </button>
              </form>
            </>
          )}

          {step === 2 && (
            <>
              <h2>Payment Method</h2>

              <div className="radio-group">
                <label className="radio-card">
                  <input
                    type="radio"
                    name="payment"
                    value="cod"
                    checked={paymentMethod === "cod"}
                    onChange={() => setPaymentMethod("cod")}
                  />
                  <div>
                    <strong>Cash on Delivery</strong>
                    <span>Pay when your order arrives</span>
                  </div>
                </label>

                <label className="radio-card">
                  <input
                    type="radio"
                    name="payment"
                    value="upi"
                    checked={paymentMethod === "upi"}
                    onChange={() => setPaymentMethod("upi")}
                  />
                  <div>
                    <strong>UPI</strong>
                    <span>GPay, PhonePe, Paytm</span>
                  </div>
                </label>

                <label className="radio-card">
                  <input
                    type="radio"
                    name="payment"
                    value="card"
                    checked={paymentMethod === "card"}
                    onChange={() => setPaymentMethod("card")}
                  />
                  <div>
                    <strong>Card</strong>
                    <span>Credit / Debit card</span>
                  </div>
                </label>
              </div>

              {serverError && <p className="form-error">{serverError}</p>}

              <div className="checkout-actions">
                <button
                  type="button"
                  className="secondary-button"
                  onClick={() => setStep(1)}
                  disabled={submitting}
                >
                  ← Back
                </button>
                <button
                  type="button"
                  className="auth-button"
                  onClick={placeOrder}
                  disabled={submitting}
                >
                  {submitting
                    ? "Placing order…"
                    : `Place Order · ₹${grandTotal}`}
                </button>
              </div>
            </>
          )}
        </div>

        {/* RIGHT — ORDER SUMMARY */}
        <aside className="order-summary">
          <h2>Order Summary</h2>

          <div className="summary-items">
            {cart.map((item) => (
              <div className="summary-item" key={item.id}>
                <div className="summary-item-info">
                  <h4>{item.name}</h4>
                  <p>Qty: {item.quantity}</p>
                </div>
                <strong>₹{(item.price * item.quantity).toLocaleString("en-IN")}</strong>
              </div>
            ))}
          </div>

          {/* Coupon */}
          <div className="coupon-box">
            {couponApplied ? (
              <div className="coupon-applied">
                <span>
                  ✅ {couponApplied.code} · {couponApplied.label} applied
                </span>
                <button
                  type="button"
                  className="coupon-remove"
                  onClick={removeCoupon}
                >
                  Remove
                </button>
              </div>
            ) : (
              <>
                <div className="coupon-input">
                  <input
                    type="text"
                    placeholder="Coupon code"
                    value={coupon}
                    onChange={(e) => {
                      setCoupon(e.target.value);
                      setCouponError("");
                    }}
                  />
                  <button type="button" onClick={handleApplyCoupon}>
                    Apply
                  </button>
                </div>
                {couponError && <span className="field-error">{couponError}</span>}
              </>
            )}
          </div>

          {/* Price breakdown */}
          <div className="summary-breakdown">
            <div className="summary-row">
              <span>Subtotal</span>
              <span>₹{subtotal.toLocaleString("en-IN")}</span>
            </div>
            {discount > 0 && (
              <div className="summary-row discount">
                <span>Discount</span>
                <span>−₹{discount.toLocaleString("en-IN")}</span>
              </div>
            )}
            <div className="summary-row">
              <span>Shipping</span>
              <span>{shipping === 0 ? "FREE" : `₹${shipping}`}</span>
            </div>
            <div className="summary-row">
              <span>GST (18%)</span>
              <span>₹{gst.toLocaleString("en-IN")}</span>
            </div>
            <div className="summary-total">
              <span>Total</span>
              <h2>₹{grandTotal.toLocaleString("en-IN")}</h2>
            </div>
          </div>

          <Link to="/cart" className="edit-cart-link">
            ← Edit Cart
          </Link>

          <p className="secure-note">🔒 Secure checkout · 100% safe payments</p>
        </aside>

      </div>
    </div>
  );
}

export default Checkout;