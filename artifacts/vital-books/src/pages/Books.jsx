import { books } from "../data/books.js";
import BookCard from "../components/BookCard.jsx";

export default function Books() {
  return (
    <main style={{ padding: "64px 0 100px" }}>
      <div className="container">
        <div style={{ textAlign: "center", marginBottom: 48 }}>
          <div className="section-label">Our Collection</div>
          <h1 className="section-title">All Books</h1>
          <p style={{ color: "var(--muted)", maxWidth: 480, margin: "0 auto", fontSize: 16 }}>
            Each book is a deep dive into the topics that shape who you are and how you perform.
          </p>
        </div>

        <div style={{
          display: "grid",
          gridTemplateColumns: "repeat(auto-fill, minmax(300px, 1fr))",
          gap: 40,
        }}>
          {books.map((book) => (
            <BookCard key={book.id} book={book} />
          ))}
        </div>
      </div>
    </main>
  );
}
