import { useState, useEffect, useMemo } from "react";
import { Link, useNavigate } from "react-router-dom";

function MyOrders() {
  const navigate = useNavigate();

  const [orders, setOrders] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);
  const [activeFilter, setActiveFilter] = useState("all");

  const isLoggedIn = localStorage.getItem("isLoggedIn") === "true";

  // Redirect if not logged in
  useEffect(() => {
    if (!isLoggedIn) {
      navigate("/login", { replace: true });
    }
  }, [isLoggedIn, navigate]);

  // Simulated data fetch — replace with real API call
  useEffect(() => {
    if (!isLoggedIn) return;

    let cancelled = false;

    const fetchOrders = async () => {
      setLoading(true);
      setError(null);

      try {
        // TODO: replace with real API
        // const res = await fetch("/api/orders", {
        //   headers: { Authorization: `Bearer ${token}` },
        // });
        // if (!res.ok) throw new Error("Failed to load orders");
        // const data = await res.json();

        const data = [];
        await new Promise((r) => setTimeout(r, 500));

        if (!cancelled) setOrders(data);
      } catch (err) {
        if (!cancelled) setError(err.message || "Something went wrong");
      } finally {
        if (!cancelled) setLoading(false);
      }
    };

    fetchOrders();
    return () => { cancelled = true; };
  }, [isLoggedIn]);

  // Filter orders by status
  const filteredOrders = useMemo(() => {
    if (activeFilter === "all") return orders;
    return orders.filter(
      (o) => o.status.toLowerCase() === activeFilter.toLowerCase()
    );
  }, [orders, activeFilter]);

  // Format currency
  const formatPrice = (value) =>
    new Intl.NumberFormat("en-IN", {
      style: "currency",
      currency: "INR",
      maximumFractionDigits: 0,
    }).format(value);

  // Format date
  const formatDate = (dateStr) =>
    new Date(dateStr).toLocaleDateString("en-IN", {
      day: "numeric",
      month: "short",
      year: "numeric",
    });

  // Get status class for styling
  const getStatusClass = (status) => {
    const map = {
      delivered: "status-delivered",
      shipped: "status-shipped",
      processing: "status-processing",
      cancelled: "status-cancelled",
    };
    return map[status?.toLowerCase()] || "status-processing";
  };

  // Don't render if not logged in (redirect in progress)
  if (!isLoggedIn) return null;

  return (
    <div className="page-container orders-page">

      {/* ---- HEADER ---- */}
      <div className="orders-header">
        <div>
          <h1>My Orders</h1>
          <p>Track and manage your purchases.</p>
        </div>

        <Link to="/products" className="continue-shopping">
          ← Continue Shopping
        </Link>
      </div>

      {/* ---- LOADING ---- */}
      {loading && (
        <div className="orders-loading" role="status" aria-live="polite">
          <div className="spinner" aria-hidden="true"></div>
          <p>Loading your orders…</p>
        </div>
      )}

      {/* ---- ERROR ---- */}
      {!loading && error && (
        <div className="orders-error" role="alert">
          <div className="orders-icon">⚠️</div>
          <h2>Couldn't load your orders</h2>
          <p>{error}</p>
          <button
            onClick={() => window.location.reload()}
            className="primary-button"
          >
            Try Again
          </button>
        </div>
      )}

      {/* ---- EMPTY ---- */}
      {!loading && !error && orders.length === 0 && (
        <div className="empty-orders">
          <div className="orders-icon" aria-hidden="true">📦</div>
          <h2>No Orders Yet!</h2>
          <p>
            You haven't placed any orders yet. Explore our products and
            discover something special.
          </p>
          <Link to="/gift-items" className="primary-button">
            Explore Gift Items
          </Link>
        </div>
      )}

      {/* ---- ORDERS ---- */}
      {!loading && !error && orders.length > 0 && (
        <>
          {/* Filter tabs */}
          <div className="orders-filter">
            {["all", "processing", "shipped", "delivered"].map((f) => (
              <button
                key={f}
                className={`filter-tab ${activeFilter === f ? "active" : ""}`}
                onClick={() => setActiveFilter(f)}
              >
                {f.charAt(0).toUpperCase() + f.slice(1)}
              </button>
            ))}
          </div>

          {filteredOrders.length === 0 ? (
            <div className="empty-orders">
              <p>No orders match this filter.</p>
              <button
                className="primary-button"
                onClick={() => setActiveFilter("all")}
              >
                View All Orders
              </button>
            </div>
          ) : (
            <div className="orders-list">
              {filteredOrders.map((order) => (
                <div className="order-card" key={order.id}>
                  <div className="order-top">
                    <div>
                      <h3>Order #{order.id}</h3>
                      <p>Ordered: {formatDate(order.date)}</p>
                    </div>
                    <span className={`order-status ${getStatusClass(order.status)}`}>
                      {order.status}
                    </span>
                  </div>

                  <div className="order-items">
                    {order.items.map((item) => (
                      <div className="order-product" key={item.id}>
                        <img src={item.image} alt={item.name} loading="lazy" />
                        <div className="order-product-info">
                          <h4>{item.name}</h4>
                          <p>Qty: {item.quantity}</p>
                          <p>Price: {formatPrice(item.price)}</p>
                        </div>
                      </div>
                    ))}
                  </div>

                  <div className="order-bottom">
                    <div className="order-total">
                      <span>Total</span>
                      <h3>{formatPrice(order.total)}</h3>
                    </div>
                    <p className="order-payment">
                      Payment: <span>{order.paymentStatus}</span>
                    </p>
                  </div>

                  <div className="order-actions">
                    <Link
                      to={`/products/${order.items[0]?.id}`}
                      className="secondary-button"
                    >
                      View Items
                    </Link>
                    {order.status?.toLowerCase() === "delivered" && (
                      <button className="secondary-button">
                        Download Invoice
                      </button>
                    )}
                  </div>
                </div>
              ))}
            </div>
          )}
        </>
      )}

    </div>
  );
}

export default MyOrders;