import { Switch, Route, Router as WouterRouter } from "wouter";
import Navbar from "./components/Navbar.jsx";
import Footer from "./components/Footer.jsx";
import Home from "./pages/Home.jsx";
import Books from "./pages/Books.jsx";
import ProductPage from "./pages/ProductPage.jsx";
import DownloadPage from "./pages/DownloadPage.jsx";
import Reviews from "./pages/Reviews.jsx";
import Contact from "./pages/Contact.jsx";
import "./styles/global.css";

function NotFound() {
  return (
    <main style={{ textAlign: "center", padding: "120px 24px" }}>
      <h1 style={{ fontFamily: "var(--font-display)", fontSize: 48, color: "var(--dark)" }}>
        404
      </h1>
      <p style={{ color: "var(--muted)", marginTop: 12 }}>Page not found.</p>
    </main>
  );
}

function Router() {
  return (
    <>
      <Navbar />
      <Switch>
        <Route path="/" component={Home} />
        <Route path="/books" component={Books} />
        <Route path="/book/:id" component={ProductPage} />
        <Route path="/download" component={DownloadPage} />
        <Route path="/reviews" component={Reviews} />
        <Route path="/contact" component={Contact} />
        <Route component={NotFound} />
      </Switch>
      <Footer />
    </>
  );
}

export default function App() {
  return (
    <WouterRouter base={import.meta.env.BASE_URL.replace(/\/$/, "")}>
      <Router />
    </WouterRouter>
  );
}
