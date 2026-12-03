import { Link, useNavigate } from "react-router-dom";
import { useCart } from "../context/CartContext.jsx";

const products = [
  {
    id: 1,
    name: "3D Printed Miniature",
    price: 499,
    category: "Collectibles",
    image: "https://images.unsplash.com/photo-1591488320449-011701bb6704?w=500",
  },
  {
    id: 2,
    name: "Customized Keychain",
    price: 199,
    category: "Accessories",
    image: "https://images.unsplash.com/photo-1605634694653-3a4bf8a300b8?w=500",
  },
  {
    id: 3,
    name: "Personalized Gift",
    price: 799,
    category: "Gifts",
    image: "https://images.unsplash.com/photo-1549465220-1a8b9238cd48?w=500",
  },
  {
    id: 4,
    name: "Custom Desk Organizer",
    price: 1299,
    category: "Office",
    image: "https://images.unsplash.com/photo-1494438639946-1ebd1d20bf85?w=500",
  },
  {
    id: 5,
    name: "3D Printed Nameplate",
    price: 599,
    category: "Decor",
    image: "https://images.unsplash.com/photo-1618005198919-d3d4b5a92ead?w=500",
  },
  {
    id: 6,
    name: "Geometric Planter",
    price: 899,
    category: "Home",
    image: "https://images.unsplash.com/photo-1485955900006-10f4d324d411?w=500",
  },
];

function Products() {
  const { addToCart } = useCart();
  const navigate = useNavigate();

  // 1. Check if the user is logged in
  const isLoggedIn = localStorage.getItem("isLoggedIn") === "true";

  function handleAddToCart(product) {
    if (!isLoggedIn) {
      // Redirect to login if they somehow click it while logged out
      navigate("/login", { state: { message: "Please login to add items to your cart." } });
      return;
    }
    
    addToCart(product);
    navigate("/cart"); // Takes logged-in user straight to the cart
  }

  return (
    <div className="page-container">
      <div className="shop-header">
        <h1>Our Products</h1>
        <p>Explore our premium 3D printed products, custom designs, and personalized gifts.</p>
      </div>

      <div className="product-grid">
        {products.map((product) => (
          <div className="product-card" key={product.id}>
            
            {/* Image with Hover Effect and Fallback */}
            <Link to={`/products/${product.id}`} className="product-image-link">
              <span className="product-badge">{product.category}</span>
              <img 
                src={product.image || "https://images.unsplash.com/photo-1634017839464-5c339ebe3cb4?w=500"} 
                alt={product.name} 
                loading="lazy"
              />
            </Link>

            <div className="product-info">
              <Link to={`/products/${product.id}`}>
                <h3>{product.name}</h3>
              </Link>
              <p className="price">₹{product.price}</p>
              
              <div className="product-actions">
                {/* 2. Conditionally render the button based on login status */}
                {isLoggedIn ? (
                  <button
                    className="add-button"
                    onClick={() => handleAddToCart(product)}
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

                <Link to={`/products/${product.id}`} className="buy-now-btn">
                  Details
                </Link>
              </div>
            </div>

          </div>
        ))}
      </div>
    </div>
  );
}

export default Products;