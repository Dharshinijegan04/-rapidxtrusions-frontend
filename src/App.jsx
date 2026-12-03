import { useEffect } from "react";
import { Routes, Route, useLocation } from "react-router-dom"; // ✅ Added useLocation

import Navbar from "./components/Navbar";
import Footer from "./components/Footer";

import Home from "./pages/Home";
import Products from "./pages/Products";
import ProductDetails from "./pages/ProductDetails";
import About from "./pages/About";
import Contact from "./pages/Contact";
import Cart from "./pages/Cart";
import Login from "./pages/Login";

// ✅ NEW PAGES — referenced in Navbar.jsx
import Services from "./pages/Services";
import GiftItems from "./pages/GiftItems";
import MyOrders from "./pages/MyOrders";

// ✅ NEW PAGES — Auth & Checkout
import Register from "./pages/Register.jsx";
import Checkout from "./pages/Checkout.jsx";

import "./App.css";

function App() {
  const location = useLocation(); // ✅ Get current route

  // ✅ Define routes where the Navbar should be hidden
  const hideNavbarRoutes = ["/login", "/register"];
  const showNavbar = !hideNavbarRoutes.includes(location.pathname);

  // Interactive 3D Parallax Background Effect
  useEffect(() => {
    const bg = document.querySelector(".bg-3d");
    if (!bg || window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;

    const shapes = bg.querySelectorAll(".shape");
    let tx = 0, ty = 0, cx = 0, cy = 0;
    let animationFrameId;

    const handleMouseMove = (e) => {
      tx = (e.clientX / window.innerWidth - 0.5) * 2;
      ty = (e.clientY / window.innerHeight - 0.5) * 2;
    };

    const loop = () => {
      cx += (tx - cx) * 0.06;
      cy += (ty - cy) * 0.06;

      shapes.forEach((s, i) => {
        const depth = (i + 1) * 7;
        s.style.translate = `${cx * depth}px ${cy * depth}px`;
      });
      animationFrameId = requestAnimationFrame(loop);
    };

    window.addEventListener("mousemove", handleMouseMove);
    loop();

    return () => {
      window.removeEventListener("mousemove", handleMouseMove);
      cancelAnimationFrame(animationFrameId);
    };
  }, []);

  return (
    <>
      {/* --- 3D ANIMATED BACKGROUND --- */}
      <div className="bg-3d" aria-hidden="true">
        <div className="shape cube">
          <div className="face front"></div>
          <div className="face back"></div>
          <div className="face right"></div>
          <div className="face left"></div>
          <div className="face top"></div>
          <div className="face bottom"></div>
        </div>
        <div className="shape ring"></div>
        <div className="shape pyramid"></div>
        <div className="shape orb orb-1"></div>
        <div className="shape orb orb-2"></div>
        <div className="shape orb orb-3"></div>
        <div className="shape orb orb-4"></div>
        <div className="grid-floor"></div>
      </div>

      {/* --- CONDITIONAL NAVBAR --- */}
      {showNavbar && <Navbar />}

      {/* --- PAGE CONTENT ROUTER --- */}
      <main style={{ minHeight: "70vh" }}>
        <Routes>
          <Route path="/" element={<Home />} />
          <Route path="/products" element={<Products />} />
          <Route path="/products/:id" element={<ProductDetails />} />
          <Route path="/about" element={<About />} />
          <Route path="/contact" element={<Contact />} />
          <Route path="/cart" element={<Cart />} />
          <Route path="/login" element={<Login />} />

          {/* ✅ NEW ROUTES */}
          <Route path="/services" element={<Services />} />
          <Route path="/gift-items" element={<GiftItems />} />
          <Route path="/my-orders" element={<MyOrders />} />

          {/* ✅ AUTH & CHECKOUT */}
          <Route path="/register" element={<Register />} />
          <Route path="/checkout" element={<Checkout />} />

          {/* Optional: 404 fallback */}
          <Route path="*" element={<Home />} />
        </Routes>
      </main>

      {/* --- FOOTER --- */}
      <Footer />
    </>
  );
}

export default App;