import { useState, useEffect, useRef } from "react";
import { useLocation } from "wouter";
import "../styles/CheckoutPopup.css";

function isValidEmail(email) {
  return /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email);
}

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

  // Keep refs to current field values so createOrder can read them
  // without the PayPal button effect needing to re-run on every keystroke
  const nameRef = useRef(name);
  const emailRef = useRef(email);
  const setErrorsRef = useRef(setErrors);
  const paypalRef = useRef(null);
  const buttonInstanceRef = useRef(null);

  useEffect(() => { nameRef.current = name; }, [name]);
  useEffect(() => { emailRef.current = email; }, [email]);

  // Load PayPal SDK once on mount
  useEffect(() => {
    if (window.paypal) {
      setPaypalReady(true);
      return;
    }
    const script = document.createElement("script");
    // TODO: Replace 'sb' with the real PayPal client-id linked to anaskidai3@gmail.com
    script.src = "https://www.paypal.com/sdk/js?client-id=AedENt7D1nXOy7t-fGgHq_reBFHElBq1bzPrMS_qVUSCqvsi4sTv8kklVU4m0cN4LAFLyN-aiI1Zx6NT&currency=USD";
    script.async = true;
    script.onload = () => setPaypalReady(true);
    script.onerror = () => console.error("Failed to load PayPal SDK");
    document.body.appendChild(script);
  }, []);

  // Render PayPal button ONCE when SDK is ready — no re-renders on field changes
  useEffect(() => {
    if (!paypalReady || !paypalRef.current) return;

    // Only render once — if already rendered, skip
    if (buttonInstanceRef.current) return;

    const instance = window.paypal.Buttons({
      style: {
        shape: "pill",
        color: "gold",
        layout: "vertical",
        label: "paypal",
        height: 48,
      },
      createOrder: (data, actions) => {
        // Read latest values from refs — no stale closures
        const currentName = nameRef.current;
        const currentEmail = emailRef.current;
        const errs = {};
        if (!currentName.trim()) errs.name = "Name is required";
        if (!currentEmail.trim()) errs.email = "Email is required";
        else if (!isValidEmail(currentEmail)) errs.email = "Enter a valid email";

        if (Object.keys(errs).length > 0) {
          setErrorsRef.current(errs);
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
          const purchase = {
            bookId: book.id,
            buyerName: nameRef.current,
            buyerEmail: emailRef.current,
            orderId: details.id,
            timestamp: Date.now(),
          };
          const existing = JSON.parse(localStorage.getItem("vitalbooks_purchases") || "[]");
          existing.push(purchase);
          localStorage.setItem("vitalbooks_purchases", JSON.stringify(existing));
          navigate(`/download?book=${book.id}`);
        });
      },
      onError: () => {
        // Suppress PayPal's unhandled SDK errors from crashing the page
      },
    });

    buttonInstanceRef.current = instance;
    instance.render(paypalRef.current).catch(() => {
      // Suppress render errors (e.g. component unmounted before render completes)
    });

    // Cleanup: close the button instance when the popup unmounts
    return () => {
      if (buttonInstanceRef.current) {
        try { buttonInstanceRef.current.close(); } catch (_) {}
        buttonInstanceRef.current = null;
      }
    };
  }, [paypalReady, book, navigate]);

  const handleOverlayClick = (e) => {
    if (e.target === e.currentTarget) onClose();
  };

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
        <button className="checkout-popup__close" onClick={onClose} aria-label="Close">
          ✕
        </button>

        <div className="checkout-popup__header">
          <div className="checkout-popup__label">Complete your purchase</div>
          <div className="checkout-popup__title">{book.title}</div>
          <div className="checkout-popup__price">${book.price.toFixed(2)}</div>
        </div>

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

        {/* PayPal button — rendered once, never cleared */}
        <div className="checkout-popup__paypal">
  <form
    action="https://www.paypal.com/cgi-bin/webscr"
    method="post"
    target="_top"
  >
    <input type="hidden" name="cmd" value="_s-xclick" />
    <input type="hidden" name="hosted_button_id" value="VARKPHLZRDG2J" />
    <input type="hidden" name="currency_code" value="USD" />
    <input
      type="image"
      src="https://www.paypalobjects.com/en_US/i/btn/btn_buynowCC_LG.gif"
      style={{ border: 0 }}
      name="submit"
      title="PayPal هو أسهل وآمَن وسيلة للدفع الإلكتروني!"
      alt="شراء الآن"
      // **هنا لازم نحيد أي prop غير صالح لJSX**
    />
  </form>
</div>

        <div className="checkout-popup__secure">
          <LockIcon />
          <span>🔒 Secured by PayPal</span>
        </div>
      </div>
    </div>
  );
}
