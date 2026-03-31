import { useLocation } from "wouter";
import { books } from "../data/books.js";
import BookCard from "../components/BookCard.jsx";
import "../styles/Home.css";

export default function Home() {
  const [, navigate] = useLocation();

  return (
    <main>
      {/* Hero */}
      <section className="hero">
        {/* Decorative SVG shapes */}
        <svg className="hero__deco" viewBox="0 0 480 480" fill="none">
          <circle cx="240" cy="240" r="230" stroke="#C9A84C" strokeWidth="2" />
          <circle cx="240" cy="240" r="180" stroke="#C9A84C" strokeWidth="1" />
          <circle cx="240" cy="240" r="120" stroke="#C9A84C" strokeWidth="1" />
        </svg>
        <svg className="hero__deco-left" viewBox="0 0 320 320" fill="none">
          <polygon points="160,20 300,280 20,280" stroke="#C9A84C" strokeWidth="2" fill="none" />
        </svg>

        <div className="container">
          <div className="hero__label">Premium Digital Books</div>
          <h1 className="hero__title">
            Books That<br /><em>Change Everything</em>
          </h1>
          <p className="hero__subtitle">
            Carefully curated knowledge on performance, health, and mental clarity.
            Download instantly. Transform permanently.
          </p>
          <div className="hero__cta">
            <button className="btn-primary" onClick={() => navigate("/books")}>
              Browse Books
            </button>
            <button className="btn-ghost" onClick={() => navigate("/contact")}>
              Learn More
            </button>
          </div>
        </div>
      </section>

      {/* Books section */}
      <section className="books-section">
        <div className="container">
          <div className="books-section__header">
            <div className="section-label">Our Collection</div>
            <h2 className="section-title">Featured Books</h2>
          </div>

          <div className="books-grid">
            {books.map((book) => (
              <BookCard key={book.id} book={book} />
            ))}
          </div>
        </div>
      </section>

      {/* Divider */}
      <div className="container">
        <div className="gold-divider">
          <span>✦</span>
        </div>
      </div>

      {/* Why section */}
      <section className="why-section">
        <div className="container">
          <div className="why-section__header">
            <div className="section-label">Why Vital Books</div>
            <h2 className="section-title">Built for Real People</h2>
          </div>

          <div className="why-grid">
            <div className="why-card">
              <div className="why-card__icon">📚</div>
              <div className="why-card__title">Quality Content</div>
              <p className="why-card__text">
                Every book is researched, refined, and written to give you maximum value with no filler.
              </p>
            </div>
            <div className="why-card">
              <div className="why-card__icon">⚡</div>
              <div className="why-card__title">Instant Download</div>
              <p className="why-card__text">
                Get your PDF the moment your payment clears. No waiting, no shipping, no hassle.
              </p>
            </div>
            <div className="why-card">
              <div className="why-card__icon">🔒</div>
              <div className="why-card__title">Secure Payment</div>
              <p className="why-card__text">
                Powered by PayPal — your financial data is never stored or handled by us.
              </p>
            </div>
          </div>
        </div>
      </section>
    </main>
  );
}
