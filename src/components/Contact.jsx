import { useState } from "react";
import { FaLinkedin, FaCheck } from "react-icons/fa6";
import { SiGmail, SiGithub } from "react-icons/si";
import { personalInfo } from "../data/portfolioData";
import "./Contact.css";

function Contact() {
  const [formData, setFormData] = useState({
    name: "",
    email: "",
    message: "",
  });
  const [status, setStatus] = useState("idle");

  const handleChange = (e) => {
    const { name, value } = e.target;
    setFormData((prev) => ({ ...prev, [name]: value }));
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    if (!formData.name || !formData.email || !formData.message) return;

    setStatus("sending");
    setTimeout(() => {
      setStatus("sent");
      setFormData({ name: "", email: "", message: "" });
      setTimeout(() => setStatus("idle"), 3500);
    }, 1000);
  };

  return (
    <section id="contact" className="section contact-section">
      <div className="section-inner">
        <div className="contact-card-container">
          <p className="contact-eyebrow">Get in Touch</p>
          <h2 className="contact-main-title">
            Contact<span className="title-dot">.</span>
          </h2>

          <form className="contact-form" onSubmit={handleSubmit}>
            <div className="form-group">
              <label htmlFor="name" className="form-label">
                Your Name.
              </label>
              <input
                type="text"
                id="name"
                name="name"
                value={formData.name}
                onChange={handleChange}
                placeholder="Whats's your name?"
                className="form-input"
                required
              />
            </div>

            <div className="form-group">
              <label htmlFor="email" className="form-label">
                Your Email.
              </label>
              <input
                type="email"
                id="email"
                name="email"
                value={formData.email}
                onChange={handleChange}
                placeholder="Whats's your email?"
                className="form-input"
                required
              />
            </div>

            <div className="form-group">
              <label htmlFor="message" className="form-label">
                Your Message.
              </label>
              <textarea
                id="message"
                name="message"
                value={formData.message}
                onChange={handleChange}
                rows={5}
                placeholder="What do you want to say?"
                className="form-textarea"
                required
              />
            </div>

            <button
              type="submit"
              className={`form-submit-btn ${status === "sent" ? "btn-sent" : ""}`}
              disabled={status === "sending"}
            >
              {status === "sending" && "Sending..."}
              {status === "sent" && (
                <>
                  <FaCheck /> Sent
                </>
              )}
              {status === "idle" && "Send"}
            </button>
          </form>

          {/* Social Links & Info Footer */}
          <div className="contact-footer-info">

            <div className="contact-socials">
              <a
                href={personalInfo.linkedin}
                target="_blank"
                rel="noreferrer"
                aria-label="LinkedIn"
                className="social-btn linkedin-btn"
              >
                <FaLinkedin />
              </a>
              <a
                href={`mailto:${personalInfo.email}`}
                aria-label="Gmail"
                className="social-btn gmail-btn"
              >
                <SiGmail />
              </a>
              <a
                href={personalInfo.github}
                target="_blank"
                rel="noreferrer"
                aria-label="GitHub"
                className="social-btn github-btn"
              >
                <SiGithub />
              </a>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}

export default Contact;


