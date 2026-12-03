import { Link } from "react-router-dom";
import Reveal from "../components/Reveal";

const services = [
  {
    id: 1,
    title: "3D Printing",
    description: "Convert your digital designs into physical products using industrial-grade 3D printing technology.",
    image: "https://images.unsplash.com/photo-1634017839464-5c339ebe3cb4?w=600",
  },
  {
    id: 2,
    title: "Rapid Prototyping",
    description: "Develop and test functional product prototypes quickly before moving into full-scale production.",
    image: "https://images.unsplash.com/photo-1581091226825-a6a2a5aee158?w=600",
  },
  {
    id: 3,
    title: "Product Design",
    description: "Create custom product concepts, CAD models, and engineering solutions based on your specific requirements.",
    image: "https://images.unsplash.com/photo-1581092334651-ddf26d9a09d0?w=600",
  },
  {
    id: 4,
    title: "Customized Gifts",
    description: "Explore personalized gifts, architectural models, miniatures, keychains, and creative custom products.",
    image: "https://images.unsplash.com/photo-1549465220-1a8b9238cd48?w=600",
  },
  {
    id: 5,
    title: "Industrial Components",
    description: "Custom-designed functional components and jigs for industrial, manufacturing, and engineering applications.",
    image: "https://images.unsplash.com/photo-1565514020179-026b92b84bb6?w=600",
  },
  {
    id: 6,
    title: "Bulk 3D Printing",
    description: "High-volume, reliable printing solutions for projects that require multiple identical or varied products.",
    image: "https://images.unsplash.com/photo-1615828636374-e8cc71a8b87b?w=600",
  },
];

function Services() {
  return (
    <div className="services-page">
      
      {/* MOVED: Wrapped both header and grid inside .page-container */}
      <div className="page-container">
        
        {/* Page Header */}
        <div className="shop-header">
          <Reveal animation="slide-up">
            <h1>Our Services</h1>
            <p>Innovative 3D Printing & Custom Manufacturing Solutions tailored for your business.</p>
          </Reveal>
        </div>

        {/* Main Grid */}
        <div className="solutions-grid">
          {services.map((service, index) => (
            <Reveal key={service.id} animation="slide-up" delay={index * 100}>
              <div className="solution-card" style={{ padding: "0", overflow: "hidden", textAlign: "left" }}>
                <div style={{ width: "100%", height: "200px", overflow: "hidden" }}>
                  <img 
                    src={service.image} 
                    alt={service.title} 
                    style={{ width: "100%", height: "100%", objectFit: "cover", transition: "transform 0.4s ease" }}
                    onMouseOver={(e) => e.currentTarget.style.transform = "scale(1.05)"}
                    onMouseOut={(e) => e.currentTarget.style.transform = "scale(1)"}
                  />
                </div>
                <div style={{ padding: "30px" }}>
                  <h3 style={{ marginTop: "0" }}>{service.title}</h3>
                  <p style={{ marginBottom: "20px" }}>{service.description}</p>
                  <Link to="/contact" className="continue-shopping-link" style={{ display: "inline-block" }}>
                    Enquire Now →
                  </Link>
                </div>
              </div>
            </Reveal>
          ))}
        </div>
      </div>

      {/* CTA Section */}
      <section className="contact-section" id="contact">
        <Reveal animation="slide-up">
          <h2>Have a Custom Project in Mind?</h2>
          <p>Tell us about your requirements and let's discuss how our engineering team can help.</p>
          <div className="contact-buttons">
            <Link to="/contact" className="primary-button">
              Contact Us
            </Link>
          </div>
        </Reveal>
      </section>

    </div>
  );
}

export default Services;