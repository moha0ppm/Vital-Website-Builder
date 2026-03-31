import { useState, useEffect, useRef } from "react";
import { useLocation } from "wouter";
import "../styles/CheckoutPopup.css";

// Validates email format
function isValidEmail(email) {
  return /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email);
}

// Lock icon SVG
function LockIcon() {
  return (
    <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
      <rect x="3" y="11" width="18" height="11" rx="2" ry="2" />
      <path d="M7 11V7a5 5 0 0 1 10 0v4" />
    </svg>
  );
}

export default function CheckoutPopup({ book, onClose }) {
  const [, navigate] = useLocation();
  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [errors, setErrors] = useState({});
  const [paypalReady, setPaypalReady] = useState(false);
  const paypalRef = useRef(null);

  // Load PayPal SDK
  useEffect(() => {
    if (window.paypal) {
      setPaypalReady(true);
      return;
    }

    const script = document.createElement("script");
    // TODO: Replace 'sb' with the real PayPal client-id linked to anaskidai3@gmail.com
    script.src = "https://www.paypal.com/sdk/js?client-id=sb&currency=USD";
    script.async = true;
    script.onload = () => setPaypalReady(true);
    script.onerror = () => console.error("Failed to load PayPal SDK");
    document.body.appendChild(script);
  }, []);

  // Render PayPal button once SDK ready and form is valid
  useEffect(() => {
    if (!paypalReady || !paypalRef.current) return;

    // Clear previous button
    paypalRef.current.innerHTML = "";

    window.paypal
      .Buttons({
        style: {
          shape: "pill",
          color: "gold",
          layout: "vertical",
          label: "paypal",
          height: 48,
        },
        createOrder: (data, actions) => {
          // Validate before creating order
          const errs = {};
          if (!name.trim()) errs.name = "Name is required";
          if (!email.trim()) errs.email = "Email is required";
          else if (!isValidEmail(email)) errs.email = "Enter a valid email";

          if (Object.keys(errs).length > 0) {
            setErrors(errs);
            return Promise.reject(new Error("Validation failed"));
          }

          return actions.order.create({
            purchase_units: [
              {
                description: book.title,
                amount: { value: String(book.price.toFixed(2)) },
              },
            ],
          });
        },
        onApprove: (data, actions) => {
          return actions.order.capture().then((details) => {
            // Save purchase to localStorage
            const purchase = {
              bookId: book.id,
              buyerName: name,
              buyerEmail: email,
              orderId: details.id,
              timestamp: Date.now(),
            };
            const existing = JSON.parse(localStorage.getItem("vitalbooks_purchases") || "[]");
            existing.push(purchase);
            localStorage.setItem("vitalbooks_purchases", JSON.stringify(existing));

            // Redirect to download page
            navigate(`/download?book=${book.id}`);
          });
        },
        onError: (err) => {
          console.error("PayPal error:", err);
        },
      })
      .render(paypalRef.current);
  }, [paypalReady, name, email, book, navigate]);

  // Close on overlay click
  const handleOverlayClick = (e) => {
    if (e.target === e.currentTarget) onClose();
  };

  // Validate inline on blur
  const validateName = () => {
    if (!name.trim()) setErrors((e) => ({ ...e, name: "Name is required" }));
    else setErrors((e) => ({ ...e, name: undefined }));
  };

  const validateEmail = () => {
    if (!email.trim()) setErrors((e) => ({ ...e, email: "Email is required" }));
    else if (!isValidEmail(email)) setErrors((e) => ({ ...e, email: "Enter a valid email" }));
    else setErrors((e) => ({ ...e, email: undefined }));
  };

  return (
    <div className="checkout-overlay" onClick={handleOverlayClick}>
      <div className="checkout-popup" role="dialog" aria-modal="true">
        {/* Close button */}
        <button className="checkout-popup__close" onClick={onClose} aria-label="Close">
          ✕
        </button>

        {/* Header */}
        <div className="checkout-popup__header">
          <div className="checkout-popup__label">Complete your purchase</div>
          <div className="checkout-popup__title">{book.title}</div>
          <div className="checkout-popup__price">${book.price.toFixed(2)}</div>
        </div>

        {/* Form */}
        <div className="checkout-popup__form">
          <div className="checkout-popup__field">
            <label htmlFor="checkout-name">Full Name</label>
            <input
              id="checkout-name"
              type="text"
              placeholder="Your full name"
              value={name}
              onChange={(e) => setName(e.target.value)}
              onBlur={validateName}
              className={errors.name ? "error" : ""}
              autoComplete="name"
            />
            {errors.name && <span className="checkout-popup__error">{errors.name}</span>}
          </div>

          <div className="checkout-popup__field">
            <label htmlFor="checkout-email">Email Address</label>
            <input
              id="checkout-email"
              type="email"
              placeholder="you@example.com"
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              onBlur={validateEmail}
              className={errors.email ? "error" : ""}
              autoComplete="email"
            />
            {errors.email && <span className="checkout-popup__error">{errors.email}</span>}
          </div>
        </div>

        {/* PayPal button container */}
        <div className="checkout-popup__paypal" ref={paypalRef}>
          {!paypalReady && (
            <div style={{ textAlign: "center", color: "var(--muted)", fontSize: 14 }}>
              Loading payment…
            </div>
          )}
        </div>

        {/* Security note */}
        <div className="checkout-popup__secure">
          <LockIcon />
          <span>🔒 Secured by PayPal</span>
        </div>
      </div>
    </div>
  );
}
