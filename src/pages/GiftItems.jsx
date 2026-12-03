import { Link, useNavigate } from "react-router-dom";
import { useCart } from "../context/CartContext.jsx";
import Reveal from "../components/Reveal";

const giftItems = [
  {
    id: 101,
    name: "Personalized Keychain",
    price: 199,
    category: "Personalized Gifts",
    image: "https://images.unsplash.com/photo-1605634694653-3a4bf8a300b8?w=500",
  },
  {
    id: 102,
    name: "3D Printed Miniature",
    price: 499,
    category: "3D Printed Gifts",
    image: "https://images.unsplash.com/photo-1591488320449-011701bb6704?w=500",
  },
  {
    id: 103,
    name: "Customized Name Plate",
    price: 399,
    category: "Personalized Gifts",
    image: "https://images.unsplash.com/photo-1618005198919-d3d4b5a92ead?w=500",
  },
  {
    id: 104,
    name: "Decorative Gift Item",
    price: 599,
    category: "Home Decor",
    image: "https://images.unsplash.com/photo-1494438639946-1ebd1d20bf85?w=500",
  },
  {
    id: 105,
    name: "3D Printed Photo Frame",
    price: 699,
    category: "Personalized Gifts",
    image: "https://images.unsplash.com/photo-1513201099705-a9746e1e201f?w=500",
  },
  {
    id: 106,
    name: "Customized Desk Accessory",
    price: 449,
    category: "3D Printed Gifts",
    image: "https://images.unsplash.com/photo-1581091226825-a6a2a5aee158?w=500",
  },
];

function GiftItems() {
  const { addToCart } = useCart();
  const navigate = useNavigate();

  // Check login status
  const isLoggedIn = localStorage.getItem("isLoggedIn") === "true";

  // Handle Add to Cart click
  const handleAddToCart = (item) => {
    if (!isLoggedIn) {
      navigate("/login", { state: { message: "Please login to add items to your cart." } });
      return;
    }
    addToCart(item);
    navigate("/cart");
  };

  return (
    <div className="gift-page">
      
      <div className="page-container">
        
        {/* Page Header */}
        <div className="shop-header">
          <Reveal animation="slide-up">
            <h1>Unique Gifts, Made Just for You</h1>
            <p>Discover personalized gifts and creative 3D-printed products for every occasion.</p>
          </Reveal>
        </div>

        {/* Category Filter / Grid */}
        <Reveal animation="slide-up" delay={100}>
          <div className="gift-categories">
            {["Personalized Gifts", "3D Printed Gifts", "Home Decor"].map((cat) => (
              <a href="#gift-products" className="gift-category-pill" key={cat}>
                {cat}
              </a>
            ))}
          </div>
        </Reveal>

        {/* Products */}
        <div className="product-grid" id="gift-products">
          {giftItems.map((item, index) => (
            <Reveal key={item.id} animation="slide-up" delay={index * 100}>
              <div className="product-card">
                
                {/* Image with Fallback & Lazy Loading */}
                <Link to={`/products/${item.id}`} className="product-image-link">
                  <span className="product-badge">{item.category}</span>
                  <img 
                    src={item.image || "https://images.unsplash.com/photo-1634017839464-5c339ebe3cb4?w=500"} 
                    alt={item.name} 
                    loading="lazy"
                  />
                </Link>

                <div className="product-info">
                  {/* Title link */}
                  <Link to={`/products/${item.id}`}>
                    <h3>{item.name}</h3>
                  </Link>
                  <p className="price">₹{item.price}</p>

                  <div className="product-actions">
                    {/* Conditionally render Add to Cart based on login */}
                    {isLoggedIn ? (
                      <button
                        className="add-button"
                        onClick={() => handleAddToCart(item)}
                      >
                        Add to Cart
                      </button>
                    ) : (
                      <Link 
                        to="/login" 
                        className="add-button" 
                        style={{ textDecoration: "none" }}
                      >
                        Login to Buy
                      </Link>
                    )}

                    {/* Details button */}
                    <Link to={`/products/${item.id}`} className="buy-now-btn">
                      Details
                    </Link>
                  </div>
                </div>

              </div>
            </Reveal>
          ))}
        </div>
      </div>

      {/* CTA Banner */}
      <section className="contact-section" id="contact">
        <Reveal animation="slide-up">
          <h2>Want a Gift Designed Specially for You?</h2>
          <p>Share your idea with us and enquire about customized 3D-printed gifts.</p>
          <div className="contact-buttons">
            <Link to="/contact" className="primary-button">
              Request Custom Gift
            </Link>
          </div>
        </Reveal>
      </section>

    </div>
  );
}

export default GiftItems;