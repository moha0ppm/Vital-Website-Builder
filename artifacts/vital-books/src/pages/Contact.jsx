import { useState } from "react";
import "../styles/Contact.css";

export default function Contact() {
  const [form, setForm] = useState({
    name: "",
    email: "",
    subject: "",
    message: "",
  });
  const [errors, setErrors] = useState({});
  const [submitted, setSubmitted] = useState(false);

  const validate = () => {
    const errs = {};
    if (!form.name.trim()) errs.name = true;
    if (!form.email.trim() || !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(form.email)) errs.email = true;
    if (!form.subject) errs.subject = true;
    if (!form.message.trim()) errs.message = true;
    return errs;
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    const errs = validate();
    setErrors(errs);
    if (Object.keys(errs).length === 0) {
      setSubmitted(true);
    }
  };

  const handleChange = (key) => (e) => {
    setForm((f) => ({ ...f, [key]: e.target.value }));
    setErrors((er) => ({ ...er, [key]: false }));
  };

  if (submitted) {
    return (
      <main className="contact-page">
        <div className="container">
          <div className="contact-form-card" style={{ maxWidth: 520, margin: "0 auto" }}>
            <div className="contact-form__success">
              <div className="contact-form__success-icon">✉️</div>
              <h2 className="contact-form__success-title">Message Sent!</h2>
              <p className="contact-form__success-text">
                Thank you! We'll get back to you soon.
              </p>
            </div>
          </div>
        </div>
      </main>
    );
  }

  return (
    <main className="contact-page">
      <div className="container">
        <div className="contact-layout">
          {/* Info */}
          <div className="contact-info">
            <h1 className="contact-info__title">Get in Touch</h1>
            <p className="contact-info__text">
              Have a question, a partnership proposal, or just want to say hello?
              We'd love to hear from you.
            </p>

            <div className="contact-info__items">
              <div className="contact-info__item">
                <div className="contact-info__icon">📧</div>
                <div>
                  <div className="contact-info__label">Email</div>
                  <div className="contact-info__value">hello@vitalbooks.com</div>
                </div>
              </div>
              <div className="contact-info__item">
                <div className="contact-info__icon">⏱️</div>
                <div>
                  <div className="contact-info__label">Response Time</div>
                  <div className="contact-info__value">Within 24 hours</div>
                </div>
              </div>
              <div className="contact-info__item">
                <div className="contact-info__icon">🌍</div>
                <div>
                  <div className="contact-info__label">Support</div>
                  <div className="contact-info__value">Available worldwide</div>
                </div>
              </div>
            </div>
          </div>

          {/* Form */}
          <div className="contact-form-card">
            <form className="contact-form" onSubmit={handleSubmit} noValidate>
              <div className="contact-form__field">
                <label htmlFor="contact-name">Full Name</label>
                <input
                  id="contact-name"
                  type="text"
                  placeholder="Your name"
                  value={form.name}
                  onChange={handleChange("name")}
                  className={errors.name ? "error" : ""}
                />
              </div>

              <div className="contact-form__field">
                <label htmlFor="contact-email">Email Address</label>
                <input
                  id="contact-email"
                  type="email"
                  placeholder="you@example.com"
                  value={form.email}
                  onChange={handleChange("email")}
                  className={errors.email ? "error" : ""}
                />
              </div>

              <div className="contact-form__field">
                <label htmlFor="contact-subject">Subject</label>
                <select
                  id="contact-subject"
                  value={form.subject}
                  onChange={handleChange("subject")}
                  className={errors.subject ? "error" : ""}
                >
                  <option value="">Select a subject…</option>
                  <option value="general">General Inquiry</option>
                  <option value="order">Order Issue</option>
                  <option value="partnership">Partnership</option>
                </select>
              </div>

              <div className="contact-form__field">
                <label htmlFor="contact-message">Message</label>
                <textarea
                  id="contact-message"
                  placeholder="Write your message here…"
                  value={form.message}
                  onChange={handleChange("message")}
                  className={errors.message ? "error" : ""}
                />
              </div>

              <button type="submit" className="btn-primary">
                Send Message
              </button>
            </form>
          </div>
        </div>
      </div>
    </main>
  );
}
