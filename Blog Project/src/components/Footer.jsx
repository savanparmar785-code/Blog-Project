// =============================================================================
// src/components/Footer.jsx
// =============================================================================
// Footer is a simple, responsive bottom section of the page.
// It is rendered in App.jsx so it appears on every page.
// =============================================================================

import { Link } from "react-router-dom";

const Footer = () => {
  // Get the current year dynamically so we don't have to update it manually
  const currentYear = new Date().getFullYear();

  return (
    <footer className="footer">
      <div className="footer-container">
        {/* ── Brand Section ────────────────────────────────────────────── */}
        <div className="footer-brand">
          <span className="footer-logo">📝 ReactBlog</span>
          <p className="footer-tagline">
            A beginner-friendly blog built with React JS, JSON Server & Fetch API.
          </p>
        </div>

        {/* ── Quick Links ───────────────────────────────────────────────── */}
        <div className="footer-links">
          <h4 className="footer-heading">Quick Links</h4>
          <ul>
            <li><Link to="/">🏠 Home</Link></li>
            <li><Link to="/add">✏️ Write a Post</Link></li>
          </ul>
        </div>

        {/* ── Tech Stack ───────────────────────────────────────────────── */}
        <div className="footer-links">
          <h4 className="footer-heading">Built With</h4>
          <ul>
            <li>⚛️ React JS (Vite)</li>
            <li>🛣️ React Router DOM</li>
            <li>🌐 Fetch API</li>
            <li>🗄️ JSON Server</li>
            <li>🎨 Vanilla CSS</li>
          </ul>
        </div>
      </div>

      {/* ── Bottom Bar ───────────────────────────────────────────────────── */}
      <div className="footer-bottom">
        <p>© {currentYear} ReactBlog — Made for beginners learning React JS.</p>
      </div>
    </footer>
  );
};

export default Footer;
