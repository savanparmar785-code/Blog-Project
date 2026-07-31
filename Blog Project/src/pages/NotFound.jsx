// =============================================================================
// src/pages/NotFound.jsx
// =============================================================================
// NotFound is the 404 page. It renders when a user visits a URL that doesn't
// match any defined route in App.jsx.
//
// In React Router, you add a catch-all route with path="*" to render this page:
//   <Route path="*" element={<NotFound />} />
//
// Key Concepts:
//   - useNavigate: Lets us redirect the user programmatically (e.g., go home)
// =============================================================================

import { useNavigate } from "react-router-dom";

const NotFound = () => {
  const navigate = useNavigate(); // Hook to navigate programmatically

  return (
    <main className="page-container">
      <div className="not-found-container">
        {/* Giant 404 graphic */}
        <div className="not-found-code">404</div>
        <div className="not-found-icon">🔍</div>

        <h1 className="not-found-title">Page Not Found</h1>
        <p className="not-found-message">
          Oops! The page you're looking for doesn't exist.
          It might have been moved, deleted, or you may have typed the URL incorrectly.
        </p>

        {/* Action buttons */}
        <div className="not-found-actions">
          {/* Go Home button */}
          <button
            className="btn btn-primary"
            onClick={() => navigate("/")} // Navigate to home page
          >
            🏠 Go to Home
          </button>

          {/* Go Back button — uses browser history */}
          <button
            className="btn btn-secondary"
            onClick={() => navigate(-1)} // -1 = go back one step in history
          >
            ← Go Back
          </button>
        </div>

        {/* Helpful links */}
        <div className="not-found-links">
          <p>Quick Links:</p>
          <a href="/">Home — Browse all blogs</a>
          <span> | </span>
          <a href="/add">Write a Post — Create a new blog</a>
        </div>
      </div>
    </main>
  );
};

export default NotFound;
