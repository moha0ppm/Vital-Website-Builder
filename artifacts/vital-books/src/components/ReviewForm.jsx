import { useState } from "react";
import { books } from "../data/books.js";

export default function ReviewForm({ prefilledBookId, prefilledName, onSubmit }) {
  const [name, setName] = useState(prefilledName || "");
  const [bookId, setBookId] = useState(prefilledBookId || books[0].id);
  const [stars, setStars] = useState(0);
  const [hoverStars, setHoverStars] = useState(0);
  const [comment, setComment] = useState("");
  const [submitted, setSubmitted] = useState(false);

  const handleSubmit = (e) => {
    e.preventDefault();
    if (!name.trim() || !comment.trim() || stars === 0) return;

    const review = {
      id: Date.now(),
      name: name.trim(),
      bookId,
      stars,
      comment: comment.trim(),
      date: new Date().toISOString(),
    };

    // Save to localStorage
    const existing = JSON.parse(localStorage.getItem("vitalbooks_reviews") || "[]");
    existing.unshift(review); // newest first
    localStorage.setItem("vitalbooks_reviews", JSON.stringify(existing));

    setSubmitted(true);
    if (onSubmit) onSubmit(review);

    // Reset after short delay
    setTimeout(() => {
      setName(prefilledName || "");
      setBookId(prefilledBookId || books[0].id);
      setStars(0);
      setComment("");
      setSubmitted(false);
    }, 1500);
  };

  const displayStars = hoverStars || stars;

  return (
    <form className="review-form" onSubmit={handleSubmit}>
      {/* Name */}
      <div className="review-form__field">
        <label>Your Name</label>
        <input
          type="text"
          placeholder="Your name"
          value={name}
          onChange={(e) => setName(e.target.value)}
          required
        />
      </div>

      {/* Book selector */}
      <div className="review-form__field">
        <label>Book</label>
        <select value={bookId} onChange={(e) => setBookId(e.target.value)}>
          {books.map((b) => (
            <option key={b.id} value={b.id}>{b.title}</option>
          ))}
        </select>
      </div>

      {/* Star rating */}
      <div className="review-form__field">
        <label>Rating</label>
        <div className="star-rating">
          {[1, 2, 3, 4, 5].map((n) => (
            <button
              key={n}
              type="button"
              className={`star-rating__star${displayStars >= n ? " active" : " inactive"}`}
              onClick={() => setStars(n)}
              onMouseEnter={() => setHoverStars(n)}
              onMouseLeave={() => setHoverStars(0)}
              aria-label={`Rate ${n} star${n > 1 ? "s" : ""}`}
            >
              ★
            </button>
          ))}
        </div>
      </div>

      {/* Comment */}
      <div className="review-form__field">
        <label>Your Review</label>
        <textarea
          placeholder="Share your experience with this book…"
          value={comment}
          onChange={(e) => setComment(e.target.value)}
          required
        />
      </div>

      <button
        type="submit"
        className="btn-primary"
        disabled={submitted}
        style={{ opacity: submitted ? 0.6 : 1 }}
      >
        {submitted ? "Review Submitted!" : "Submit Review"}
      </button>
    </form>
  );
}
