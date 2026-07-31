// =============================================================================
// src/pages/EditBlog.jsx
// =============================================================================
// EditBlog fetches an existing blog's data (GET), displays it in BlogForm,
// and sends the updated data back to JSON Server (PUT).
//
// HTTP Methods used:
//   GET http://localhost:5000/blogs/:id  → Fetch existing data to pre-fill form
//   PUT http://localhost:5000/blogs/:id  → Replace the blog with updated data
//
// Key Concepts:
//   - useParams: React Router hook to extract the ":id" from the URL
//     Example: URL is /edit/3 → useParams() returns { id: "3" }
//   - useEffect: Fetches the blog when the component mounts
//   - useNavigate: Redirect to Home after successful update
// =============================================================================

import { useState, useEffect } from "react";
import { useParams, useNavigate } from "react-router-dom";
import BlogForm from "../components/BlogForm";
import Loader from "../components/Loader";
import { fetchBlogById, updateBlog } from "../services/api";

const EditBlog = () => {
  // ── useParams: Get the blog ID from the URL ──────────────────────────────
  // If the URL is /edit/5, then useParams() returns { id: "5" }
  // We destructure to get the id value directly
  const { id } = useParams();

  const navigate = useNavigate(); // For redirecting after successful update

  // Component state
  const [blog, setBlog] = useState(null);        // The blog we're editing
  const [isLoading, setIsLoading] = useState(true); // Loading the blog data
  const [isSaving, setIsSaving] = useState(false);  // Saving the updated data
  const [error, setError] = useState(null);

  // ── useEffect: Fetch blog data when component mounts ─────────────────────
  // We need the current blog data to pre-fill the form.
  // The dependency array [id] means this re-runs if the id changes
  // (e.g., user navigates from /edit/3 to /edit/5)
  useEffect(() => {
    const loadBlog = async () => {
      setIsLoading(true);
      try {
        // GET request: fetch the specific blog by its ID
        const data = await fetchBlogById(id);
        setBlog(data); // Store the blog data in state
      } catch (err) {
        setError("Could not load the blog post. It may not exist.");
        console.error(err);
      } finally {
        setIsLoading(false);
      }
    };

    loadBlog();
  }, [id]); // Re-run if the ID in the URL changes

  // ── Handle Form Submission (PUT) ─────────────────────────────────────────
  // PUT replaces the ENTIRE blog record.
  // We must include ALL fields (including id and createdAt) in the request.
  const handleSubmit = async (formData) => {
    setIsSaving(true);
    try {
      // Merge the updated form data with the original blog's metadata
      const updatedBlog = {
        ...formData,          // Updated fields from the form
        id: blog.id,          // Keep the original ID (PUT needs it)
        createdAt: blog.createdAt, // Keep the original creation date
      };

      // PUT request: completely replaces the blog at /blogs/:id
      await updateBlog(id, updatedBlog);

      // Redirect to the blog's detail page after successful update
      navigate(`/blog/${id}`);
    } catch (err) {
      setError("Failed to update the blog. Please try again.");
      console.error(err);
    } finally {
      setIsSaving(false);
    }
  };

  // ── Render States ────────────────────────────────────────────────────────

  // While fetching the blog data, show a spinner
  if (isLoading) return <Loader />;

  // If the blog couldn't be found, show an error
  if (error && !blog) {
    return (
      <main className="page-container">
        <div className="error-banner">
          <p>{error}</p>
          <button className="btn btn-secondary" onClick={() => navigate("/")}>
            ← Back to Home
          </button>
        </div>
      </main>
    );
  }

  return (
    <main className="page-container">
      {/* ── Page Header ───────────────────────────────────────────────── */}
      <div className="page-header">
        <h1 className="page-title">📝 Edit Blog Post</h1>
        <p className="page-subtitle">
          Editing: <em>"{blog?.title}"</em>
        </p>
      </div>

      {/* ── Error Message ─────────────────────────────────────────────── */}
      {error && <div className="error-banner"><p>{error}</p></div>}

      {/* ── Blog Form pre-filled with existing data ────────────────────── */}
      <div className="form-container">
        {/*
          Key props passed to BlogForm:
            initialData → the existing blog data to pre-fill all form fields
            onSubmit → our handleSubmit function (executes PUT request)
            isLoading → disables submit button during the request
            submitLabel → customized button text for edit mode
        */}
        <BlogForm
          initialData={blog}         // Pre-fill form with current blog data
          onSubmit={handleSubmit}
          isLoading={isSaving}
          submitLabel="Update Blog"
        />
      </div>

      {/* ── Beginner Tip Box ──────────────────────────────────────────── */}
      <div className="tip-box">
        <h4>💡 PUT vs PATCH — What's the difference?</h4>
        <ul>
          <li>
            <strong>PUT</strong> (used here): Replaces the <em>entire</em> blog record.
            All fields must be provided.
          </li>
          <li>
            <strong>PATCH</strong>: Updates only <em>specific fields</em>.
            See the View Blog page for a PATCH example.
          </li>
        </ul>
      </div>
    </main>
  );
};

export default EditBlog;
