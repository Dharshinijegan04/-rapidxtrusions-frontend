import { useState } from "react";
import { useParams, Link, useNavigate } from "react-router-dom";
import { useCart } from "../context/CartContext.jsx";

// Mock database (In a real app, you would fetch this from an API)
const productsData = [
  {
    id: "1",
    name: "3D Printed Miniature",
    price: 499,
    category: "Collectibles",
    image: "https://images.unsplash.com/photo-1591488320449-011701bb6704?w=800",
    description: "A highly detailed, precision-printed miniature figure. Perfect for tabletop gaming, collecting, or as a unique desk decoration. Printed using premium resin for maximum detail.",
    features: ["High-resolution resin", "Hand-finished", "Approx. 4 inches tall", "Durable material"],
  },
  {
    id: "2",
    name: "Customized Keychain",
    price: 199,
    category: "Accessories",
    image: "https://images.unsplash.com/photo-1605634694653-3a4bf8a300b8?w=800",
    description: "A durable, personalized 3D printed keychain. Choose from a variety of colors and add your own name or text. A perfect small gift or accessory.",
    features: ["Custom text available", "Lightweight & durable", "Stainless steel ring", "Multiple color options"],
  },
  {
    id: "3",
    name: "Personalized Gift",
    price: 799,
    category: "Gifts",
    image: "https://images.unsplash.com/photo-1549465220-1a8b9238cd48?w=800",
    description: "A unique, custom-designed gift tailored to your specifications. Whether it's a custom geometric sculpture or a personalized item, we bring your ideas to life.",
    features: ["100% unique design", "Premium PLA/Resin materials", "Gift wrapping available", "Made to order"],
  },
];

function ProductDetails() {
  const { id } = useParams();
  const navigate = useNavigate();
  const { addToCart } = useCart();
  const [quantity, setQuantity] = useState(1);

  // Find the product based on the URL ID
  const product = productsData.find((p) => p.id === id);

  // Fallback if product isn't found
  if (!product) {
    return (
      <div className="page-container" style={{ textAlign: "center", paddingTop: "150px" }}>
        <h1>Product Not Found</h1>
        <p>We couldn't find the product you're looking for.</p>
        <Link to="/products" className="primary-button" style={{ marginTop: "20px", display: "inline-block" }}>
          Back to Products
        </Link>
      </div>
    );
  }

  const handleAddToCart = () => {
    // Add the product with the selected quantity
    for (let i = 0; i < quantity; i++) {
      addToCart(product);
    }
    navigate("/cart");
  };

  return (
    <div className="page-container">
      {/* Breadcrumbs for easy navigation */}
      <div className="breadcrumbs">
        <Link to="/">Home</Link> <span>/</span>
        <Link to="/products">Products</Link> <span>/</span>
        <span className="current">{product.name}</span>
      </div>

      <div className="product-details-layout">
        
        {/* Left Side: Image */}
        <div className="product-details-image">
          <img src={product.image} alt={product.name} />
        </div>

        {/* Right Side: Info */}
        <div className="product-details-info">
          <span className="product-details-category">{product.category}</span>
          <h1>{product.name}</h1>
          <p className="product-details-price">₹{product.price}</p>
          
          <p className="product-details-desc">{product.description}</p>

          <ul className="product-features">
            {product.features.map((feature, index) => (
              <li key={index}>✓ {feature}</li>
            ))}
          </ul>

          <div className="product-purchase-actions">
            {/* Quantity Selector */}
            <div className="quantity-selector">
              <button onClick={() => setQuantity(Math.max(1, quantity - 1))}>-</button>
              <span>{quantity}</span>
              <button onClick={() => setQuantity(quantity + 1)}>+</button>
            </div>

            {/* Add to Cart */}
            <button className="primary-button add-to-cart-large" onClick={handleAddToCart}>
              Add to Cart
            </button>
          </div>

          {/* Custom Enquiry CTA */}
          <div className="custom-enquiry-box">
            <p>Need this customized? We can adjust size, color, and text.</p>
            <Link to="/contact" className="secondary-button" style={{ display: "inline-block", marginTop: "10px" }}>
              Enquire for Customization
            </Link>
          </div>

        </div>
      </div>
    </div>
  );
}

export default ProductDetails;