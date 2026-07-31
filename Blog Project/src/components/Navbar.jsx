// =============================================================================
// src/components/Navbar.jsx
// =============================================================================
// The Navbar component is the top navigation bar of our blog application.
// It stays at the top of every page (because it's rendered in App.jsx).
//
// Key React Concepts Used Here:
//   - NavLink: A special <Link> from React Router that adds an "active" CSS
//     class automatically when the current URL matches the link's path.
//   - useState: Used to track if the mobile menu is open or closed.
//   - Functional Component: A regular JavaScript function that returns JSX.
// =============================================================================

import { useState } from "react"; // useState hook for mobile menu toggle
import { NavLink } from "react-router-dom"; // NavLink adds active class automatically

// The Navbar component doesn't receive any props — it's self-contained.
const Navbar = () => {
  // useState for mobile hamburger menu toggle
  // isMenuOpen = current state (true/false), setIsMenuOpen = function to update it
  const [isMenuOpen, setIsMenuOpen] = useState(false);

  // This function toggles the menu open/closed
  // !isMenuOpen flips the boolean: true becomes false, false becomes true
  const toggleMenu = () => setIsMenuOpen(!isMenuOpen);

  // Close the mobile menu when a link is clicked
  const closeMenu = () => setIsMenuOpen(false);

  return (
    // <nav> is a semantic HTML5 element that represents a navigation section
    <nav className="navbar">
      <div className="navbar-container">
        {/* ── Logo / Brand ──────────────────────────────────────────────── */}
        {/* NavLink to="/" takes the user to the Home page when clicked */}
        <NavLink to="/" className="navbar-brand" onClick={closeMenu}>
          <span className="brand-icon">📝</span>
          <span className="brand-text">ReactBlog</span>
        </NavLink>

        {/* ── Desktop Navigation Links ──────────────────────────────────── */}
        {/* These links are visible on larger screens */}
        <ul className={`navbar-links ${isMenuOpen ? "open" : ""}`}>
          <li>
            {/* NavLink automatically adds className="active" when URL matches */}
            <NavLink
              to="/"
              className={({ isActive }) => (isActive ? "nav-link active" : "nav-link")}
              onClick={closeMenu}
              end // 'end' means only match exactly "/" not "/anything"
            >
              🏠 Home
            </NavLink>
          </li>
          <li>
            <NavLink
              to="/add"
              className={({ isActive }) => (isActive ? "nav-link active" : "nav-link")}
              onClick={closeMenu}
            >
              ✏️ Write Post
            </NavLink>
          </li>
        </ul>

        {/* ── Write Post Button (visible on desktop) ────────────────────── */}
        <NavLink to="/add" className="btn btn-primary navbar-btn">
          + New Post
        </NavLink>

        {/* ── Hamburger Button (visible on mobile only) ─────────────────── */}
        {/* This button toggles the mobile menu open/closed */}
        <button
          className={`hamburger ${isMenuOpen ? "open" : ""}`}
          onClick={toggleMenu}
          aria-label="Toggle navigation menu" // Accessibility: describes button purpose
          aria-expanded={isMenuOpen}           // Accessibility: announces menu state
        >
          {/* Three lines that animate into an X when menu is open */}
          <span></span>
          <span></span>
          <span></span>
        </button>
      </div>
    </nav>
  );
};

// Export the component so other files can import and use it
export default Navbar;
