// src/pages/ContactPage.jsx
import React, { useState } from "react";
import "./ContactPage.css";
import logoImg from "../assets/logo.png";
import MainNavbar from "../components/MainNavbar";
import MainFooter from "../components/MainFooter";
import { sendContactMessage } from "../api/contact";

const ContactPage = () => {
  const [formData, setFormData] = useState({
    name: "",
    email: "",
    message: "",
  });

  const [status, setStatus] = useState(null); 
  const [loading, setLoading] = useState(false);

  const handleChange = (e) => {
    const { name, value } = e.target;
    setFormData((prev) => ({ ...prev, [name]: value }));
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setLoading(true);
    setStatus(null);

    try {
      await sendContactMessage({
        name: formData.name,
        email: formData.email,
        message: formData.message,
      });

      setStatus({ type: "success", text: "Message sent successfully!" });
      setFormData({ name: "", email: "", message: "" }); // reset
    } catch (err) {
      console.error("Contact error:", err);
      setStatus({
        type: "error",
        text: err.message || "Something went wrong. Please try again.",
      });
    } finally {
      setLoading(false);
    }
  };

  return (
    <>
      <MainNavbar />

      <div className="contact-page">
        <div className="contact-main">
          <h1 className="contact-title">Contact Us: We’re Here to Help</h1>

          <div className="contact-content">

            {/* LEFT — Illustration */}
            <div className="contact-left">
              <img
                src={logoImg}
                alt="Schedify illustration"
                className="contact-image"
              />
            </div>

            {/* RIGHT — Form + Info */}
            <div className="contact-right">
              <div className="contact-form-card">

                {/* FORM */}
                <form onSubmit={handleSubmit}>
                  <div className="contact-field">
                    <label>Your Name</label>
                    <input
                      type="text"
                      name="name"
                      placeholder="Full Name"
                      value={formData.name}
                      onChange={handleChange}
                      required
                    />
                  </div>

                  <div className="contact-field">
                    <label>Your Email</label>
                    <input
                      type="email"
                      name="email"
                      placeholder="Your Email"
                      value={formData.email}
                      onChange={handleChange}
                      required
                    />
                  </div>

                  <div className="contact-field">
                    <label>Your Message</label>
                    <textarea
                      rows="4"
                      name="message"
                      placeholder="Your Message"
                      value={formData.message}
                      onChange={handleChange}
                      required
                    />
                  </div>

                  <div className="contact-button-row">
                    <button
                      type="submit"
                      className="contact-submit-btn"
                      disabled={loading}
                    >
                      {loading ? "Sending..." : "Contact Us"}
                    </button>
                  </div>
                </form>

                {/* FEEDBACK */}
                {status && status.type === "success" && (
                  <p className="contact-success">{status.text}</p>
                )}

                {status && status.type === "error" && (
                  <p className="contact-error">{status.text}</p>
                )}

                {/* INFO SECTION */}
                <div className="contact-side-info">
                  <div className="contact-info-block">
                    <h3>Contact</h3>
                    <p>schedify@gmail.com</p>
                    <p>09064926646</p>
                  </div>

                  <div className="contact-info-block">
                    <h3>Based in</h3>
                    <p>
                      España Blvd, Sampaloc, Manila
                      <br />
                      1008, Philippines
                    </p>
                  </div>
                </div>

              </div>
            </div>

          </div>
        </div>
      </div>

      <MainFooter />
    </>
  );
};

export default ContactPage;
