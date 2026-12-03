import { Link } from "react-router-dom";
import Reveal from "../components/Reveal"; // Import the new wrapper

const stats = [
  { value: "500+", label: "Projects Delivered" },
  { value: "50+", label: "Global Clients" },
  { value: "10k+", label: "Parts Printed" },
  { value: "24/7", label: "Design Support" },
];

const solutions = [
  {
    title: "Rapid Prototyping",
    desc: "Fast, functional prototypes from your CAD files. We utilize precision FDM and Resin printing to validate your designs quickly.",
    icon: "⚙️",
  },
  {
    title: "Custom Manufacturing",
    desc: "End-to-end production of end-use parts, custom jigs, and fixtures for small to medium batch runs.",
    icon: "🏭",
  },
  {
    title: "Product Design",
    desc: "Our engineers help you optimize your models for 3D printing, ensuring structural integrity and aesthetic perfection.",
    icon: "📐",
  },
  {
    title: "Personalized Gifts",
    desc: "High-quality, custom-designed 3D printed gifts, nameplates, and architectural models for unique occasions.",
    icon: "🎁",
  },
];

function Home() {
  return (
    <div className="home-page">
      {/* --- HERO SECTION --- */}
      <section className="hero">
        <div className="hero-content">
          <Reveal animation="slide-up">
            <p className="eyebrow">INNOVATION THROUGH 3D PRINTING</p>
            <h1>
              Engineering Ideas.
              <br />
              <span>Manufacturing Reality.</span>
            </h1>
            <p className="hero-description">
              Rapid Xtrusions specializes in customer-engineered, built-to-spec 3D printing solutions. 
              From rapid prototyping to custom end-use parts, we deliver precision at scale.
            </p>
          </Reveal>
          
          <Reveal animation="slide-up" delay={200}>
            <div className="hero-buttons">
              <Link to="/products" className="primary-button">
                Explore Catalog
              </Link>
              <Link to="/contact" className="secondary-button">
                Request a Quote
              </Link>
            </div>
          </Reveal>
        </div>
      </section>

      {/* --- STATS SECTION (Like Enpro) --- */}
      <section className="stats-section">
        <div className="stats-container">
          {stats.map((stat, index) => (
            <Reveal key={index} animation="slide-up" delay={index * 100}>
              <div className="stat-card">
                <h2>{stat.value}</h2>
                <p>{stat.label}</p>
              </div>
            </Reveal>
          ))}
        </div>
      </section>

      {/* --- SOLUTIONS SECTION --- */}
      <section className="solutions-section" id="solutions">
        <Reveal animation="slide-up">
          <div className="section-heading">
            <p className="eyebrow">OUR CAPABILITIES</p>
            <h2>End-to-End Manufacturing Solutions</h2>
            <p>We provide precision 3D printing and design services across various industries.</p>
          </div>
        </Reveal>

        <div className="solutions-grid">
          {solutions.map((item, index) => (
            <Reveal key={index} animation="slide-left" delay={index * 150}>
              <div className="solution-card">
                <div className="solution-icon">{item.icon}</div>
                <h3>{item.title}</h3>
                <p>{item.desc}</p>
              </div>
            </Reveal>
          ))}
        </div>
      </section>

      {/* --- ABOUT SPLIT SECTION --- */}
      <section className="split-section">
        <div className="split-content">
          <Reveal animation="slide-right">
            <div className="split-text">
              <p className="eyebrow">WHY RAPID XTRUSIONS</p>
              <h2>Precision. Speed. Reliability.</h2>
              <p>
                Established to bridge the gap between abstract ideas and physical products, 
                we leverage industrial-grade 3D printing technology to deliver components 
                that meet the most stringent standards.
              </p>
              <ul className="about-features">
                <li>✓ Industrial-grade FDM & Resin Printing</li>
                <li>✓ High-detail prototyping and custom jigs</li>
                <li>✓ Exotic materials available (Carbon Fiber, TPU, etc.)</li>
                <li>✓ Fast turnaround time for urgent projects</li>
              </ul>
              <Link to="/about" className="secondary-button" style={{ color: 'var(--primary)', borderColor: 'var(--primary)' }}>
                Learn More About Us
              </Link>
            </div>
          </Reveal>

          <Reveal animation="slide-left" delay={200}>
            <div className="split-image-placeholder">
              <div className="glass-box">
                  <span className="box-icon">🏭</span>
                  <p>State-of-the-art manufacturing.</p>
              </div>
            </div>
          </Reveal>
        </div>
      </section>

      {/* --- CONTACT CTA SECTION --- */}
      <section className="contact-section" id="contact">
        <Reveal animation="slide-up">
          <h2>Have a Custom Project?</h2>
          <p>Let's discuss your manufacturing requirements and create something extraordinary together.</p>
          <div className="contact-buttons">
            <Link to="/contact" className="primary-button">
              Contact Engineering Team
            </Link>
          </div>
        </Reveal>
      </section>
    </div>
  );
}

export default Home;