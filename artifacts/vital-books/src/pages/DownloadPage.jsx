import { useEffect, useState } from "react";
import { useLocation } from "wouter";
import { books } from "../data/books.js";
import "../styles/DownloadPage.css";

function CheckAnimation() {
  return (
    <svg className="download-check" viewBox="0 0 80 80">
      <circle className="download-check__circle" cx="40" cy="40" r="38" />
      <polyline
        className="download-check__mark"
        points="22,42 35,55 58,28"
      />
    </svg>
  );
}

export default function DownloadPage() {
  const [, navigate] = useLocation();
  const [purchase, setPurchase] = useState(null);
  const [book, setBook] = useState(null);
  const [checked, setChecked] = useState(false);

  useEffect(() => {
    const params = new URLSearchParams(window.location.search);
    const bookId = params.get("book");

    const foundBook = books.find((b) => b.id === bookId);
    setBook(foundBook || null);

    // Check localStorage for valid purchase
    const purchases = JSON.parse(localStorage.getItem("vitalbooks_purchases") || "[]");
    const found = purchases.find((p) => p.bookId === bookId);
    setPurchase(found || null);
    setChecked(true);

    // Auto-trigger download after 2 seconds if purchase is valid
    if (found && foundBook) {
      const timer = setTimeout(() => {
        triggerDownload(foundBook);
      }, 2000);
      return () => clearTimeout(timer);
    }
  }, []);

  const triggerDownload = (b) => {
    const link = document.createElement("a");
    link.href = `/books/${b.filename}`;
    link.download = b.filename;
    document.body.appendChild(link);
    link.click();
    document.body.removeChild(link);
  };

  if (!checked) return null;

  return (
    <main className="download-page">
      <div className="container">
        {purchase && book ? (
          // Success state
          <div className="download-card">
            <CheckAnimation />
            <h1 className="download-card__title">
              Thank you, {purchase.buyerName}!
            </h1>
            <p className="download-card__subtitle">
              Your copy of <strong>{book.title}</strong> is ready.
              Your download should start automatically.
            </p>

            <div className="download-card__actions">
              <button
                className="btn-primary"
                onClick={() => triggerDownload(book)}
              >
                Download Again
              </button>
              <button
                className="download-card__secondary"
                onClick={() => navigate(`/reviews?book=${book.id}`)}
              >
                Leave a Review
              </button>
            </div>
          </div>
        ) : (
          // Error state
          <div className="download-card">
            <div className="download-error-icon">⚠️</div>
            <h1 className="download-card__title">No Valid Purchase Found</h1>
            <p className="download-card__subtitle">
              We couldn't verify your purchase. Please complete your payment first.
            </p>
            <div className="download-card__actions">
              <button className="btn-primary" onClick={() => navigate("/books")}>
                Go Back to Books
              </button>
            </div>
          </div>
        )}
      </div>
    </main>
  );
}
