import { useState } from "react";
import { useLocation, useParams } from "wouter";
import { books } from "../data/books.js";
import CheckoutPopup from "../components/CheckoutPopup.jsx";
import "../styles/ProductPage.css";

export default function ProductPage() {
  const { id } = useParams();
  const [, navigate] = useLocation();
  const [showCheckout, setShowCheckout] = useState(false);

  const book = books.find((b) => b.id === id);

  if (!book) {
    return (
      <main className="product-page">
        <div className="container">
          <div className="product-not-found">
            <h1 className="section-title">Book not found</h1>
            <p style={{ color: "var(--muted)", marginBottom: 24 }}>
              This book doesn't exist in our collection.
            </p>
            <button className="btn-primary" onClick={() => navigate("/books")}>
              Browse All Books
            </button>
          </div>
        </div>
      </main>
    );
  }

  return (
    <main className="product-page">
      <div className="container">
        {/* Back button */}
        <button className="product-back" onClick={() => navigate("/books")}>
          ← Back to Books
        </button>

        <div className="product-layout">
          {/* 3D rotating book preview */}
          <div className="product-book-wrap">
            <div className="product-book">
              <img
                src={book.cover}
                alt={book.title}
                onError={(e) => {
                  e.target.style.display = "none";
                  e.target.nextElementSibling.style.display = "flex";
                }}
              />
              <div className="product-book__placeholder" style={{ display: "none" }}>
                <span>{book.title}</span>
              </div>
            </div>
          </div>

          {/* Book info */}
          <div className="product-info">
            <span className="product-info__badge">{book.badge}</span>
            <h1 className="product-info__title">{book.title}</h1>
            <div className="product-info__price">${book.price.toFixed(2)}</div>
            <p className="product-info__desc">{book.full}</p>

            <div className="product-info__actions">
              <button className="btn-primary" onClick={() => setShowCheckout(true)}>
                Buy Now — ${book.price.toFixed(2)}
              </button>
              <button className="btn-ghost" onClick={() => navigate("/reviews")}>
                Read Reviews
              </button>
            </div>
          </div>
        </div>
      </div>

      {showCheckout && (
        <CheckoutPopup book={book} onClose={() => setShowCheckout(false)} />
      )}
    </main>
  );
}
