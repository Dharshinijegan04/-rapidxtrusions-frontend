import { Link } from "react-router-dom";
import Reveal from "../components/Reveal";

function About() {
  return (
    <div className="page-container">
      
      {/* Page Header */}
      <div className="shop-header">
        <Reveal animation="slide-up">
          <h1>About Rapid Xtrusions</h1>
          <p>Transforming imagination into reality, layer by layer.</p>
        </Reveal>
      </div>

      {/* Main Content Layout */}
      <div className="about-page-layout">
        
        {/* Left Side: Story Text */}
        <div className="about-story">
          <Reveal animation="slide-right">
            <h2>Precision. Innovation. Quality.</h2>
            <p>
              At Rapid Xtrusions, we believe that every idea deserves to be brought to life. 
              We provide innovative 3D printing solutions and customized products that push 
              the boundaries of modern manufacturing.
            </p>
            <p>
              Whether you need a functional prototype for your business or a unique, 
              personalized gift for a loved one, our team specializes in creating high-quality 
              designs, durable prototypes, and stunning 3D printed products tailored exactly to your needs.
            </p>
          </Reveal>

          <Reveal animation="slide-up" delay={200}>
            <div className="about-stats">
              <div className="stat-box">
                <h3>500+</h3>
                <p>Projects Delivered</p>
              </div>
              <div className="stat-box">
                <h3>100%</h3>
                <p>Custom Designed</p>
              </div>
              <div className="stat-box">
                <h3>24/7</h3>
                <p>Design Support</p>
              </div>
            </div>
          </Reveal>
        </div>

        {/* Right Side: Services Grid */}
        <div className="about-services-wrapper">
          <Reveal animation="slide-left">
            <h3>What We Do</h3>
          </Reveal>
          
          <div className="about-service-grid">
            <Reveal animation="slide-left" delay={100}>
              <div className="about-service-card">
                <div className="service-icon">🖨️</div>
                <h4>3D Printing</h4>
                <p>Precision FDM and resin printing for functional and aesthetic parts.</p>
              </div>
            </Reveal>

            <Reveal animation="slide-left" delay={200}>
              <div className="about-service-card">
                <div className="service-icon">📐</div>
                <h4>Product Prototyping</h4>
                <p>Rapid iteration from CAD models to physical prototypes.</p>
              </div>
            </Reveal>

            <Reveal animation="slide-left" delay={300}>
              <div className="about-service-card">
                <div className="service-icon">🎁</div>
                <h4>Customized Gifts</h4>
                <p>Unique, personalized items perfect for corporate or personal events.</p>
              </div>
            </Reveal>

            <Reveal animation="slide-left" delay={400}>
              <div className="about-service-card">
                <div className="service-icon">💡</div>
                <h4>Product Design</h4>
                <p>End-to-end design services to bring your abstract ideas to life.</p>
              </div>
            </Reveal>
          </div>
        </div>

      </div>

      {/* CTA Box */}
      <Reveal animation="slide-up">
        <div className="about-cta">
          <h2>Ready to start your project?</h2>
          <p>Let's collaborate and create something extraordinary together.</p>
          <Link to="/contact" className="primary-button">
            Get in Touch
          </Link>
        </div>
      </Reveal>

    </div>
  );
}

export default About;