import React from "react";
import "./ContactUs.css";

function ContactUs() {
  return (
    <section className="contact-section">
      <div className="container">
        <h2 className="section-title">Contact Us</h2>

        <form className="contact-form">
          <div className="form-group">
            <input type="text" placeholder="Your Name"  />
          </div>
          <div className="form-group">
            <input type="email" placeholder="Your Email"  />
          </div>
          <div className="form-group">
            <input type="text" placeholder="Subject"  />
          </div>
          <div className="form-group">
            <textarea placeholder="Your Message" rows="5" ></textarea>
          </div>
          <button type="submit" className="submit-btn">Send Message</button>
        </form>
      </div>
    </section>
  );
}

export default ContactUs;
