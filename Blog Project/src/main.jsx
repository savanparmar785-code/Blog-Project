// =============================================================================
// src/main.jsx
// =============================================================================
// main.jsx is the ENTRY POINT of the React application.
// This is the file that Vite loads first when starting the dev server.
//
// Key responsibilities:
//   1. Import React and ReactDOM
//   2. Import the root App component
//   3. Wrap App in BrowserRouter (enables React Router throughout the app)
//   4. Mount the entire React tree to the <div id="root"> in index.html
//
// BrowserRouter:
//   - Provides routing context to all components inside it
//   - Uses the HTML5 History API (pushState) for clean URLs like /blog/3
//     instead of hash-based URLs like /#/blog/3
//   - Must wrap the entire app so that React Router hooks (useNavigate,
//     useParams, etc.) work in any component
//
// React.StrictMode:
//   - A development tool that helps detect potential issues
//   - Intentionally renders components TWICE in development to detect side effects
//   - Has NO effect in production builds
//   - You may see your useEffect run twice in dev mode — this is normal!
// =============================================================================

import { StrictMode } from "react";
import { createRoot } from "react-dom/client"; // Modern React 18+ API
import { BrowserRouter } from "react-router-dom"; // Enables client-side routing
import App from "./App.jsx";
import "./index.css";

// createRoot() creates a React root attached to the DOM element with id="root"
// This is the React 18+ way (older apps used ReactDOM.render())
createRoot(document.getElementById("root")).render(
  <StrictMode>
    {/*
      BrowserRouter provides the routing context to ALL components inside it.
      Every React Router hook (useNavigate, useParams, NavLink) needs this.
      It MUST be the outermost wrapper for routing to work correctly.
    */}
    <BrowserRouter>
      <App />
    </BrowserRouter>
  </StrictMode>
);
