import { useState } from "react";
import Reveal from "../components/Reveal";

function Contact() {
  const [formData, setFormData] = useState({
    name: "",
    email: "",
    phone: "",
    enquiryType: "",
    message: "",
  });

  const [isSubmitted, setIsSubmitted] = useState(false);

  function handleChange(event) {
    setFormData({
      ...formData,
      [event.target.name]: event.target.value,
    });
  }

  function handleSubmit(event) {
    event.preventDefault();
    setIsSubmitted(true);

    // Reset form
    setFormData({
      name: "",
      email: "",
      phone: "",
      enquiryType: "",
      message: "",
    });

    setTimeout(() => setIsSubmitted(false), 5000);
  }

  return (
    <div className="page-container">
      
      {/* Page Header */}
      <div className="shop-header">
        <Reveal animation="slide-up">
          <h1>Get in Touch</h1>
          <p>Tell us about your project. Our engineering team will get back to you shortly.</p>
        </Reveal>
      </div>

      <div className="contact-page-layout">
        
        {/* Left Side: Detailed Form */}
        <div className="contact-form-wrapper">
          <Reveal animation="slide-right">
            <h2>Send us a message</h2>
            
            {isSubmitted ? (
              <div className="success-message">
                <span className="success-icon">✓</span>
                <h3>Thank you!</h3>
                <p>Your enquiry has been submitted successfully. We will get back to you soon.</p>
              </div>
            ) : (
              <form onSubmit={handleSubmit} className="contact-form">
                
                {/* Name & Email Row */}
                <div className="form-row">
                  <div className="form-group">
                    <label htmlFor="name">Full Name</label>
                    <input
                      type="text"
                      id="name"
                      name="name"
                      placeholder="Enter your name"
                      value={formData.name}
                      onChange={handleChange}
                      required
                    />
                  </div>
                  <div className="form-group">
                    <label htmlFor="email">Email Address</label>
                    <input
                      type="email"
                      id="email"
                      name="email"
                      placeholder="Enter your email"
                      value={formData.email}
                      onChange={handleChange}
                      required
                    />
                  </div>
                </div>

                {/* Phone & Enquiry Type Row */}
                <div className="form-row">
                  <div className="form-group">
                    <label htmlFor="phone">Phone Number</label>
                    <input
                      type="tel"
                      id="phone"
                      name="phone"
                      placeholder="Enter your phone number"
                      value={formData.phone}
                      onChange={handleChange}
                    />
                  </div>
                  <div className="form-group">
                    <label htmlFor="enquiryType">Enquiry Type</label>
                    <select
                      id="enquiryType"
                      name="enquiryType"
                      value={formData.enquiryType}
                      onChange={handleChange}
                      required
                    >
                      <option value="" disabled>Select a service</option>
                      <option value="3d-printing">3D Printing</option>
                      <option value="prototyping">Product Prototyping</option>
                      <option value="gifts">Customized Gifts</option>
                      <option value="design">Product Design</option>
                      <option value="bulk">Bulk Order Enquiry</option>
                    </select>
                  </div>
                </div>

                {/* Project Description */}
                <div className="form-group">
                  <label htmlFor="message">Project Description</label>
                  <textarea
                    id="message"
                    name="message"
                    placeholder="Describe your requirements, materials, dimensions, etc..."
                    value={formData.message}
                    onChange={handleChange}
                    required
                  />
                </div>

                {/* File Upload (Optional) */}
                <div className="form-group file-upload-group">
                  <label>Upload Reference Image (Optional)</label>
                  <div className="file-input-wrapper">
                    <input type="file" id="file-upload" className="file-input" />
                    <label htmlFor="file-upload" className="file-input-label">
                      <span className="upload-icon">📁</span> 
                      Upload your design or reference image
                    </label>
                  </div>
                </div>

                <button type="submit" className="submit-btn">
                  Submit Enquiry
                </button>
              </form>
            )}
          </Reveal>
        </div>

        {/* Right Side: Contact Info & Trust */}
        <div className="contact-info-wrapper">
          <Reveal animation="slide-left" delay={200}>
            <h2>Contact Information</h2>
            <p className="contact-subtext">Reach out to us directly or visit our workshop.</p>

            <div className="info-cards">
              <div className="info-card">
                <div className="info-icon">✉️</div>
                <div>
                  <h4>Email Us</h4>
                  <a href="mailto:hello@rapidxtrusions.com">hello@rapidxtrusions.com</a>
                </div>
              </div>

              <div className="info-card">
                <div className="info-icon">📞</div>
                <div>
                  <h4>Call Us</h4>
                  <a href="tel:+919876543210">+91 98765 43210</a>
                </div>
              </div>

              <div className="info-card">
                <div className="info-icon">📍</div>
                <div>
                  <h4>Location</h4>
                  <p>123 Innovation Hub, Tech City, India</p>
                </div>
              </div>
            </div>

            <div className="response-time-box">
              <h4>⚡ Fast Response</h4>
              <p>We usually respond to all enquiries within 24 business hours. For urgent projects, please call us directly.</p>
            </div>
          </Reveal>
        </div>

      </div>
    </div>
  );
}

export default Contact;