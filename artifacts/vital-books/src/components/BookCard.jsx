import { useState } from "react";
import { useLocation } from "wouter";
import "../styles/BookCard.css";
import CheckoutPopup from "./CheckoutPopup";

export default function BookCard({ book }) {
  const [showCheckout, setShowCheckout] = useState(false);
  const [, navigate] = useLocation();

  return (
    <>
      <article className="book-card">
        {/* Cover image */}
        <div className="book-card__cover">
          <img
            src={book.cover}
            alt={book.title}
            onError={(e) => {
              // Fallback gradient placeholder if image missing
              e.target.style.display = "none";
              e.target.parentElement.classList.add("book-card__cover--fallback");
            }}
          />
          <div
            className="book-card__cover-placeholder"
            style={{ display: "none" }}
          >
            <span>{book.title}</span>
          </div>
          <span className="book-card__badge">{book.badge}</span>
        </div>

        {/* Body */}
        <div className="book-card__body">
          <h3 className="book-card__title">{book.title}</h3>
          <p className="book-card__desc">{book.short}</p>

          <div className="book-card__actions">
            <div className="book-card__footer">
              <span className="book-card__price">${book.price.toFixed(2)}</span>
            </div>
            <button className="btn-primary" onClick={() => setShowCheckout(true)}>
              Buy Now
            </button>
            <button
              className="book-card__view-link"
              onClick={() => navigate(`/book/${book.id}`)}
            >
              View Details
            </button>
          </div>
        </div>
      </article>

      {showCheckout && (
        <CheckoutPopup book={book} onClose={() => setShowCheckout(false)} />
      )}
    </>
  );
}
