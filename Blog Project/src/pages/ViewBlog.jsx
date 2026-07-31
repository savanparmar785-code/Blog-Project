// =============================================================================
// src/pages/ViewBlog.jsx
// =============================================================================
// ViewBlog shows the complete details of a single blog post.
// It demonstrates:
//   - GET: Fetching a single blog by ID
//   - PATCH: Updating only one field (Quick Edit feature)
//   - DELETE: Removing the blog with a confirmation dialog
//
// HTTP Methods:
//   GET   http://localhost:5000/blogs/:id   → Load full blog details
//   PATCH http://localhost:5000/blogs/:id   → Update a single field
//   DELETE http://localhost:5000/blogs/:id  → Delete the blog
//
// Key Concepts:
//   - useParams: Get blog ID from URL (e.g., /blog/3 → id = "3")
//   - useNavigate: Redirect after delete
//   - useEffect: Load blog data on mount
//   - Conditional Rendering: Different UI states (loading, error, data)
// =============================================================================

import { useState, useEffect } from "react";
import { useParams, useNavigate, Link } from "react-router-dom";
import Loader from "../components/Loader";
import { fetchBlogById, patchBlog, deleteBlog } from "../services/api";

// Available categories for the PATCH quick-edit feature
const CATEGORIES = ["React", "JavaScript", "TypeScript", "Node.js", "CSS", "Database", "Tools", "Deployment", "Other"];

const ViewBlog = () => {
  const { id } = useParams();   // Get the blog ID from the URL
  const navigate = useNavigate(); // For redirecting after delete

  // Blog data state
  const [blog, setBlog] = useState(null);
  const [isLoading, setIsLoading] = useState(true);
  const [error, setError] = useState(null);

  // Delete confirmation modal state
  const [showDeleteModal, setShowDeleteModal] = useState(false);
  const [isDeleting, setIsDeleting] = useState(false);

  // PATCH quick-edit state
  const [patchField, setPatchField] = useState(null); // Which field we're patching
  const [patchValue, setPatchValue] = useState("");    // New value for that field
  const [isPatching, setIsPatching] = useState(false); // PATCH in progress
  const [patchSuccess, setPatchSuccess] = useState(""); // Success message

  // ── Fetch Blog Data on Mount ─────────────────────────────────────────────
  useEffect(() => {
    const loadBlog = async () => {
      setIsLoading(true);
      setError(null);
      try {
        // GET /blogs/:id — fetch the specific blog
        const data = await fetchBlogById(id);
        setBlog(data);
      } catch (err) {
        setError("This blog post could not be found.");
        console.error(err);
      } finally {
        setIsLoading(false);
      }
    };

    loadBlog();
  }, [id]);

  // ── Format Date for Display ──────────────────────────────────────────────
  const formatDate = (dateString) => {
    return new Date(dateString).toLocaleDateString("en-US", {
      weekday: "long",
      year: "numeric",
      month: "long",
      day: "numeric",
    });
  };

  // ── PATCH Handler ────────────────────────────────────────────────────────
  // PATCH sends only the field we want to update, not the entire blog.
  // This is the key difference between PUT (full replacement) and PATCH (partial).
  const handlePatch = async () => {
    if (!patchValue.trim()) {
      alert("Please enter a new value.");
      return;
    }

    setIsPatching(true);
    try {
      // PATCH request: only send the one field we want to update
      // Example: { category: "CSS" } — all other fields remain unchanged
      const updatedBlog = await patchBlog(id, { [patchField]: patchValue.trim() });

      // Update local state with the returned updated blog
      setBlog(updatedBlog);
      setPatchField(null);  // Close the edit panel
      setPatchValue("");
      setPatchSuccess(`✅ ${patchField} updated successfully using PATCH!`);
      setTimeout(() => setPatchSuccess(""), 3000); // Hide success message after 3 seconds
    } catch (err) {
      alert("Failed to update the field. Please try again.");
      console.error(err);
    } finally {
      setIsPatching(false);
    }
  };

  // ── Delete Handler ───────────────────────────────────────────────────────
  const handleDelete = async () => {
    setIsDeleting(true);
    try {
      // DELETE /blogs/:id — removes the blog from db.json
      await deleteBlog(id);
      // After deletion, navigate back to the Home page
      navigate("/", { replace: true });
    } catch (err) {
      alert("Failed to delete the blog. Please try again.");
      console.error(err);
    } finally {
      setIsDeleting(false);
    }
  };

  // ── Loading State ────────────────────────────────────────────────────────
  if (isLoading) return <Loader />;

  // ── Error State ──────────────────────────────────────────────────────────
  if (error || !blog) {
    return (
      <main className="page-container">
        <div className="not-found-container">
          <div className="not-found-icon">📭</div>
          <h2>Blog Not Found</h2>
          <p>{error || "This blog post doesn't exist."}</p>
          <Link to="/" className="btn btn-primary">
            ← Back to Home
          </Link>
        </div>
      </main>
    );
  }

  // ── Main Render ──────────────────────────────────────────────────────────
  return (
    <main className="page-container">
      {/* ── Back Link ─────────────────────────────────────────────────── */}
      <Link to="/" className="back-link">
        ← Back to All Posts
      </Link>

      {/* ── Blog Hero Image ───────────────────────────────────────────── */}
      <div className="blog-hero">
        <img
          src={blog.image}
          alt={blog.title}
          className="blog-hero-image"
          onError={(e) => { e.target.style.display = "none"; }}
        />
      </div>

      {/* ── Blog Article ──────────────────────────────────────────────── */}
      <article className="blog-article">
        {/* Category Badge */}
        <span className="category-badge category-badge-lg">{blog.category}</span>

        {/* Blog Title */}
        <h1 className="blog-article-title">{blog.title}</h1>

        {/* Meta: Author & Date */}
        <div className="blog-article-meta">
          <span className="meta-item">👤 <strong>{blog.author}</strong></span>
          <span className="meta-divider">•</span>
          <span className="meta-item">📅 {formatDate(blog.createdAt)}</span>
        </div>

        {/* Full Description */}
        <div className="blog-article-body">
          {/* Split description into paragraphs on double newlines */}
          {blog.description.split("\n\n").map((paragraph, index) => (
            <p key={index}>{paragraph}</p>
          ))}
        </div>
      </article>

      {/* ── Action Buttons ────────────────────────────────────────────── */}
      <div className="blog-actions">
        <Link to={`/edit/${blog.id}`} className="btn btn-primary">
          ✏️ Edit Full Blog (PUT)
        </Link>
        <button
          className="btn btn-danger"
          onClick={() => setShowDeleteModal(true)}
        >
          🗑️ Delete Blog
        </button>
      </div>

      {/* ── PATCH Quick Edit Section ──────────────────────────────────── */}
      {/* This section demonstrates PATCH — updating only one field */}
      <div className="patch-section">
        <h3 className="patch-title">⚡ Quick Edit (PATCH)</h3>
        <p className="patch-description">
          PATCH updates only ONE specific field without changing the rest of the blog.
          Try updating the category, title, or author below:
        </p>

        {/* PATCH success message */}
        {patchSuccess && <div className="patch-success">{patchSuccess}</div>}

        {/* Quick edit buttons — one for each patchable field */}
        <div className="patch-buttons">
          {["category", "title", "author"].map((field) => (
            <button
              key={field}
              className={`btn btn-patch ${patchField === field ? "active" : ""}`}
              onClick={() => {
                setPatchField(patchField === field ? null : field);
                setPatchValue(blog[field]); // Pre-fill with current value
              }}
            >
              Update {field.charAt(0).toUpperCase() + field.slice(1)}
            </button>
          ))}
        </div>

        {/* Show the input when a field is selected */}
        {patchField && (
          <div className="patch-input-row">
            <span className="patch-label">New {patchField}:</span>

            {/* Show a dropdown for category, text input for others */}
            {patchField === "category" ? (
              <select
                className="form-input patch-input"
                value={patchValue}
                onChange={(e) => setPatchValue(e.target.value)}
              >
                <option value="">-- Select --</option>
                {CATEGORIES.map((cat) => (
                  <option key={cat} value={cat}>{cat}</option>
                ))}
              </select>
            ) : (
              <input
                type="text"
                className="form-input patch-input"
                value={patchValue}
                onChange={(e) => setPatchValue(e.target.value)}
                placeholder={`Enter new ${patchField}...`}
              />
            )}

            <button
              className="btn btn-primary"
              onClick={handlePatch}
              disabled={isPatching}
            >
              {isPatching ? "⏳ Updating..." : "✅ Apply PATCH"}
            </button>
            <button
              className="btn btn-secondary"
              onClick={() => { setPatchField(null); setPatchValue(""); }}
            >
              Cancel
            </button>
          </div>
        )}

        {/* Educational info box */}
        <div className="patch-info-box">
          <code>
            PATCH /blogs/{blog.id} → {`{ "${patchField || "field"}": "new value" }`}
          </code>
          <p>Only the specified field is changed. All other fields remain untouched.</p>
        </div>
      </div>

      {/* ── Delete Confirmation Modal ─────────────────────────────────── */}
      {showDeleteModal && (
        <div className="modal-overlay" role="dialog" aria-modal="true">
          <div className="modal">
            <div className="modal-icon">⚠️</div>
            <h3 className="modal-title">Delete This Post?</h3>
            <p className="modal-message">
              You are about to permanently delete <strong>"{blog.title}"</strong>.
              <br />
              <span className="modal-warning">This cannot be undone.</span>
            </p>
            <div className="modal-actions">
              <button
                className="btn btn-danger"
                onClick={handleDelete}
                disabled={isDeleting}
              >
                {isDeleting ? "⏳ Deleting..." : "🗑️ Yes, Delete"}
              </button>
              <button
                className="btn btn-secondary"
                onClick={() => setShowDeleteModal(false)}
                disabled={isDeleting}
              >
                ✕ Cancel
              </button>
            </div>
          </div>
        </div>
      )}
    </main>
  );
};

export default ViewBlog;
