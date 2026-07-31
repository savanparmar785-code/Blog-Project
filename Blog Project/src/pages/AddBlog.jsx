// =============================================================================
// src/pages/AddBlog.jsx
// =============================================================================
// AddBlog is the "Create New Blog" page. It renders the BlogForm component
// and handles the POST API call to create a new blog in JSON Server.
//
// HTTP Method: POST → Creates a new resource
// Endpoint: POST http://localhost:5000/blogs
// After success: Navigates user back to Home page
//
// Key Concepts:
//   - useNavigate: React Router hook to redirect programmatically after submit
//   - useState: Track loading state for the submit button
//   - Passing props to BlogForm: onSubmit callback and isLoading flag
// =============================================================================

import { useState } from "react";
import { useNavigate } from "react-router-dom"; // For navigating after form submit
import BlogForm from "../components/BlogForm";
import { createBlog } from "../services/api";

const AddBlog = () => {
  const navigate = useNavigate(); // Hook to programmatically navigate to a different page
  const [isLoading, setIsLoading] = useState(false); // Track API request state
  const [error, setError] = useState(null);

  // ── Handle Form Submission (POST) ────────────────────────────────────────
  // This function is passed to BlogForm as the onSubmit prop.
  // BlogForm calls it with the validated form data when the user clicks submit.
  const handleSubmit = async (formData) => {
    setIsLoading(true); // Disable button to prevent double submission
    setError(null);

    try {
      // Add a createdAt timestamp to the form data before sending to the server
      const newBlog = {
        ...formData,             // Spread all form fields (title, author, etc.)
        createdAt: new Date().toISOString(), // Add current timestamp
      };

      // POST request: sends newBlog as JSON in the request body
      // JSON Server will assign a unique ID and return the created blog
      await createBlog(newBlog);

      // On success, redirect to the Home page
      // replace: true replaces the history entry so pressing Back doesn't re-open form
      navigate("/", { replace: true });
    } catch (err) {
      setError("Failed to create the blog post. Please try again.");
      console.error(err);
    } finally {
      setIsLoading(false);
    }
  };

  return (
    <main className="page-container">
      {/* ── Page Header ───────────────────────────────────────────────── */}
      <div className="page-header">
        <h1 className="page-title">✏️ Write a New Post</h1>
        <p className="page-subtitle">
          Share your knowledge with the world. Fill in the details below.
        </p>
      </div>

      {/* ── Error Message ─────────────────────────────────────────────── */}
      {error && <div className="error-banner"><p>{error}</p></div>}

      {/* ── Blog Form ─────────────────────────────────────────────────── */}
      <div className="form-container">
        {/*
          We pass three things to BlogForm as props:
            1. onSubmit → our handleSubmit function (called when form is valid)
            2. isLoading → disables the button while the POST request is running
            3. submitLabel → text to show on the submit button
          We do NOT pass initialData because this is a new post (not editing)
        */}
        <BlogForm
          onSubmit={handleSubmit}
          isLoading={isLoading}
          submitLabel="Publish Blog"
        />
      </div>

      {/* ── Beginner Tip Box ──────────────────────────────────────────── */}
      <div className="tip-box">
        <h4>💡 What happens when you submit?</h4>
        <ol>
          <li>React validates your form inputs</li>
          <li>A <code>POST</code> request is sent to <code>http://localhost:5000/blogs</code></li>
          <li>JSON Server adds the blog to <code>db.json</code> with a unique ID</li>
          <li>You are redirected to the Home page where you can see the new post</li>
        </ol>
      </div>
    </main>
  );
};

export default AddBlog;
