import { Link } from "wouter";
import "../styles/Footer.css";

// Social icon SVGs
function InstagramIcon() {
  return (
    <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
      <rect x="2" y="2" width="20" height="20" rx="5" ry="5" />
      <circle cx="12" cy="12" r="4" />
      <circle cx="17.5" cy="6.5" r="1" fill="currentColor" stroke="none" />
    </svg>
  );
}

function TwitterIcon() {
  return (
    <svg width="18" height="18" viewBox="0 0 24 24" fill="currentColor">
      <path d="M18.244 2.25h3.308l-7.227 8.26 8.502 11.24H16.17l-5.214-6.817L4.99 21.75H1.68l7.73-8.835L1.254 2.25H8.08l4.713 6.231zm-1.161 17.52h1.833L7.084 4.126H5.117z" />
    </svg>
  );
}

function FacebookIcon() {
  return (
    <svg width="18" height="18" viewBox="0 0 24 24" fill="currentColor">
      <path d="M24 12.073c0-6.627-5.373-12-12-12s-12 5.373-12 12c0 5.99 4.388 10.954 10.125 11.854v-8.385H7.078v-3.47h3.047V9.43c0-3.007 1.792-4.669 4.533-4.669 1.312 0 2.686.235 2.686.235v2.953H15.83c-1.491 0-1.956.925-1.956 1.874v2.25h3.328l-.532 3.47h-2.796v8.385C19.612 23.027 24 18.062 24 12.073z" />
    </svg>
  );
}

export default function Footer() {
  return (
    <footer className="footer">
      <div className="container">
        <div className="footer__inner">
          <div className="footer__top">
            {/* Brand */}
            <div className="footer__brand">
              <div className="footer__logo">📖 Vital Books</div>
              <p className="footer__tagline">
                Books that change the way you think, feel, and live.
              </p>
              <div className="footer__social">
                <a href="#" aria-label="Instagram"><InstagramIcon /></a>
                <a href="#" aria-label="Twitter / X"><TwitterIcon /></a>
                <a href="#" aria-label="Facebook"><FacebookIcon /></a>
              </div>
            </div>

            {/* Navigation */}
            <div className="footer__nav">
              <div className="footer__nav-title">Navigation</div>
              <Link href="/">Home</Link>
              <Link href="/books">Books</Link>
              <Link href="/reviews">Reviews</Link>
              <Link href="/contact">Contact</Link>
            </div>

            {/* Legal */}
            <div className="footer__nav">
              <div className="footer__nav-title">Legal</div>
              <Link href="/contact">Privacy Policy</Link>
              <Link href="/contact">Terms of Service</Link>
              <Link href="/contact">Refund Policy</Link>
            </div>
          </div>

          {/* Bottom bar */}
          <div className="footer__bottom">
            <span className="footer__copy">© 2025 Vital Books. All rights reserved.</span>
            <div className="footer__links">
              <Link href="/contact">Privacy</Link>
              <Link href="/contact">Terms</Link>
              <Link href="/contact">Contact</Link>
            </div>
          </div>
        </div>
      </div>
    </footer>
  );
}
