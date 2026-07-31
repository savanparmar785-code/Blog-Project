// =============================================================================
// src/App.jsx
// =============================================================================
// App.jsx is the ROOT component of the entire application.
// It sets up the page layout (Navbar at top, Footer at bottom) and
// defines all the URL routes using React Router DOM.
//
// React Router Concepts:
//   - <Routes>: A container that looks at the current URL and renders the
//     first matching <Route>. Like a switch statement for URLs.
//   - <Route path="/" element={<Home />}>: When URL is "/", render Home.
//   - <Route path="/blog/:id">: The ":id" is a URL parameter — it can be
//     any value. useParams() in child components reads this value.
//   - <Route path="*">: Wildcard — matches ANY URL not matched above.
//     Used for the 404 Not Found page.
//
// Layout Structure:
//   <div className="app">
//     <Navbar />          ← Always visible at top
//     <main>              ← Changes based on URL
//       <Route .../>
//     </main>
//     <Footer />          ← Always visible at bottom
//   </div>
// =============================================================================

import { Routes, Route } from "react-router-dom"; // Routing components

// Layout Components (visible on every page)
import Navbar from "./components/Navbar";
import Footer from "./components/Footer";

// Page Components (each corresponds to a URL route)
import Home from "./pages/Home";
import AddBlog from "./pages/AddBlog";
import EditBlog from "./pages/EditBlog";
import ViewBlog from "./pages/ViewBlog";
import NotFound from "./pages/NotFound";

// Global styles
import "./App.css";

// App is the top-level component. All other components live inside it.
function App() {
  return (
    // The outermost wrapper div — gives us the flex column layout
    <div className="app">
      {/* ── Navbar: Always rendered at the top ────────────────────────── */}
      {/* It appears on every page because it's OUTSIDE the Routes */}
      <Navbar />

      {/* ── Routes: Only ONE route renders at a time ──────────────────── */}
      {/* React Router compares the current URL to each Route's path */}
      <Routes>
        {/*
          Route 1: Home Page
          URL: http://localhost:5173/
          Renders the main blog listing with search, sort, pagination
        */}
        <Route path="/" element={<Home />} />

        {/*
          Route 2: Add Blog Page
          URL: http://localhost:5173/add
          Renders the form to create a new blog post
        */}
        <Route path="/add" element={<AddBlog />} />

        {/*
          Route 3: Edit Blog Page
          URL: http://localhost:5173/edit/3
          ":id" is a URL parameter — useParams() reads it in EditBlog
        */}
        <Route path="/edit/:id" element={<EditBlog />} />

        {/*
          Route 4: View Blog Page
          URL: http://localhost:5173/blog/3
          ":id" allows each blog to have its own unique URL
        */}
        <Route path="/blog/:id" element={<ViewBlog />} />

        {/*
          Route 5: 404 Not Found Page
          URL: Anything that doesn't match the routes above
          path="*" is a wildcard — it matches any path
        */}
        <Route path="*" element={<NotFound />} />
      </Routes>

      {/* ── Footer: Always rendered at the bottom ─────────────────────── */}
      <Footer />
    </div>
  );
}

export default App;
