import { useState, useEffect } from "react";
import { Link, useLocation, useNavigate } from "react-router-dom";

export default function Navbar({ isAuthPage }) {
  const [isOpen, setIsOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);
  const [isMobileLoginOpen, setIsMobileLoginOpen] = useState(false); // New state for mobile dropdown
  const [isLoggedIn, setIsLoggedIn] = useState(
    localStorage.getItem("isLoggedIn") === "true"
  );

  const location = useLocation();
  const navigate = useNavigate();

  const isActive = (path) => location.pathname === path;
  const isHomePage = location.pathname === "/";

  useEffect(() => {
    const checkAuth = () => {
      setIsLoggedIn(localStorage.getItem("isLoggedIn") === "true");
    };
    window.addEventListener("authChange", checkAuth);
    return () => window.removeEventListener("authChange", checkAuth);
  }, []);

  useEffect(() => {
    const handleScroll = () => setScrolled(window.scrollY > 20);
    window.addEventListener("scroll", handleScroll);
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  useEffect(() => {
    if (isOpen) document.body.style.overflow = "hidden";
    else document.body.style.overflow = "unset";
    return () => { document.body.style.overflow = "unset"; };
  }, [isOpen]);

  useEffect(() => {
    setIsOpen(false);
    setIsMobileLoginOpen(false); // Close mobile login dropdown on route change
  }, [location.pathname]);

  const closeMenu = () => setIsOpen(false);

  const handleLogout = () => {
    localStorage.removeItem("isLoggedIn");
    window.dispatchEvent(new Event("authChange"));
    closeMenu();
    navigate("/login");
  };

  const toggleMobileLogin = (e) => {
    e.preventDefault();
    setIsMobileLoginOpen(!isMobileLoginOpen);
  };

  const navbarClass = `navbar ${scrolled || !isHomePage || isAuthPage ? "scrolled" : ""} ${isOpen ? "menu-open" : ""}`;

  return (
    <nav className={navbarClass}>
      <Link to={isLoggedIn ? "/products" : "/"} className="logo" onClick={closeMenu}>
        RAPID<span>XTRUSIONS</span>
        <small>3D PRINTING & CUSTOM CREATIONS</small>
      </Link>

      {!isAuthPage && (
        <>
          <button
            className={`menu-toggle ${isOpen ? "active" : ""}`}
            onClick={() => setIsOpen(!isOpen)}
          >
            <span className="bar"></span>
            <span className="bar"></span>
            <span className="bar"></span>
          </button>

          <div className={`nav-links ${isOpen ? "show" : ""}`}>
            {isLoggedIn ? (
              <>
                <Link to="/products" className={isActive("/products") ? "active-link" : ""} onClick={closeMenu}>Products</Link>
                <Link to="/gift-items" className={isActive("/gift-items") ? "active-link" : ""} onClick={closeMenu}>Gifts</Link>
                <Link to="/cart" className={isActive("/cart") ? "active-link" : ""} onClick={closeMenu}>Cart</Link>
                <Link to="/my-orders" className={isActive("/my-orders") ? "active-link" : ""} onClick={closeMenu}>My Orders</Link>
                <Link to="/contact" className={isActive("/contact") ? "active-link" : ""} onClick={closeMenu}>Contact</Link>
                <button onClick={handleLogout} className="logout-btn-desktop">Logout</button>
              </>
            ) : (
              <>
                <Link to="/" className={isActive("/") ? "active-link" : ""} onClick={closeMenu}>Home</Link>
                <Link to="/about" className={isActive("/about") ? "active-link" : ""} onClick={closeMenu}>About Us</Link>
                <Link to="/services" className={isActive("/services") ? "active-link" : ""} onClick={closeMenu}>Services</Link>
                <Link to="/products" className={isActive("/products") ? "active-link" : ""} onClick={closeMenu}>Products</Link>
                <Link to="/gift-items" className={isActive("/gift-items") ? "active-link" : ""} onClick={closeMenu}>Gifts</Link>
                <Link to="/contact" className={isActive("/contact") ? "active-link" : ""} onClick={closeMenu}>Contact</Link>
                
                {/* Mobile Click Dropdown */}
                <div className={`nav-dropdown ${isMobileLoginOpen ? "mobile-open" : ""}`}>
                  <button 
                    className={`dropdown-btn ${isActive("/login") || isActive("/register") ? "active-link" : ""}`}
                    onClick={toggleMobileLogin}
                  >
                    Login <span style={{ fontSize: "10px" }}>▼</span>
                  </button>
                  <div className="dropdown-menu">
                    <Link to="/login" onClick={closeMenu}>Sign In</Link>
                    <Link to="/register" onClick={closeMenu}>Register</Link>
                  </div>
                </div>
              </>
            )}
          </div>
        </>
      )}
    </nav>
  );
}