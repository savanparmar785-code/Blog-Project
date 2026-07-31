// =============================================================================
// src/components/Loader.jsx
// =============================================================================
// Loader displays an animated spinning circle while data is being fetched.
// It's a simple presentational component — it receives no props and just
// shows a CSS animation overlay.
//
// This spinner blocks the UI to prevent the user from interacting with
// incomplete data while an API request is in progress.
// =============================================================================

// A simple, self-contained loading spinner component
const Loader = () => {
  return (
    // The overlay covers the main content area while loading
    <div className="loader-container" role="status" aria-label="Loading...">
      {/* The spinning circle — animated purely with CSS */}
      <div className="spinner"></div>
      <p className="loader-text">Loading blogs...</p>
    </div>
  );
};

export default Loader;
