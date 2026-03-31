import { useState, useEffect } from "react";
import { books } from "../data/books.js";
import ReviewForm from "../components/ReviewForm.jsx";
import "../styles/Reviews.css";

function StarDisplay({ count }) {
  return (
    <div className="review-card__stars">
      {[1, 2, 3, 4, 5].map((n) => (
        <span key={n} style={{ color: n <= count ? "#C9A84C" : "#ddd" }}>★</span>
      ))}
    </div>
  );
}

function formatDate(iso) {
  return new Date(iso).toLocaleDateString("en-US", {
    year: "numeric",
    month: "short",
    day: "numeric",
  });
}

export default function Reviews() {
  const [reviews, setReviews] = useState([]);
  const [prefilledBookId, setPrefilledBookId] = useState(null);
  const [prefilledName, setPrefilledName] = useState("");

  useEffect(() => {
    // Pre-fill book from URL param
    const params = new URLSearchParams(window.location.search);
    const bookId = params.get("book");
    if (bookId) setPrefilledBookId(bookId);

    // Pre-fill name from most recent purchase
    const purchases = JSON.parse(localStorage.getItem("vitalbooks_purchases") || "[]");
    if (purchases.length > 0) {
      const latest = purchases[purchases.length - 1];
      setPrefilledName(latest.buyerName || "");
    }

    loadReviews();
  }, []);

  const loadReviews = () => {
    const stored = JSON.parse(localStorage.getItem("vitalbooks_reviews") || "[]");
    // Sort newest first
    stored.sort((a, b) => b.date.localeCompare(a.date));
    setReviews(stored);
  };

  const handleNewReview = () => {
    loadReviews();
  };

  const getBookTitle = (bookId) => {
    const b = books.find((x) => x.id === bookId);
    return b ? b.title : bookId;
  };

  return (
    <main className="reviews-page">
      <div className="container">
        <div className="reviews-page__header">
          <div className="section-label">Community Feedback</div>
          <h1 className="section-title">Reader Reviews</h1>
          <p style={{ color: "var(--muted)", maxWidth: 480, margin: "0 auto", fontSize: 16 }}>
            Real experiences from real readers. Join the community.
          </p>
        </div>

        <div className="reviews-layout">
          {/* Form */}
          <div className="review-form-card">
            <h2 className="review-form-card__title">Leave a Review</h2>
            <ReviewForm
              prefilledBookId={prefilledBookId}
              prefilledName={prefilledName}
              onSubmit={handleNewReview}
            />
          </div>

          {/* Reviews list */}
          <div className="reviews-list">
            {reviews.length === 0 ? (
              <div className="reviews-empty">
                No reviews yet. Be the first to share your experience!
              </div>
            ) : (
              reviews.map((review) => (
                <article key={review.id} className="review-card">
                  <div className="review-card__header">
                    <div className="review-card__name">{review.name}</div>
                    <div className="review-card__meta">
                      <StarDisplay count={review.stars} />
                      <span className="review-card__date">{formatDate(review.date)}</span>
                    </div>
                  </div>
                  <div className="review-card__book">{getBookTitle(review.bookId)}</div>
                  <p className="review-card__comment">{review.comment}</p>
                </article>
              ))
            )}
          </div>
        </div>
      </div>
    </main>
  );
}
