// =============================================================================
// src/components/BlogForm.jsx
// =============================================================================
// BlogForm is a REUSABLE form component used by both AddBlog and EditBlog pages.
// It handles:
//   - Controlled form inputs (React controls the input values via state)
//   - Real-time form validation with error messages
//   - Image URL preview as the user types
//   - Character counter for the description field
//   - Submitting form data to the parent component via a callback prop
//
// Key React Concepts:
//   - Controlled Components: Input values are tied to React state.
//     Every keystroke updates state via onChange, and state drives the value.
//   - useEffect: When in "edit mode", we pre-fill the form with existing data.
//   - Props: BlogForm receives initialData (for edit mode) and onSubmit callback.
// =============================================================================

import { useState, useEffect } from "react";

// Maximum characters allowed in the description field
const MAX_DESCRIPTION_LENGTH = 1000;

// Available blog categories
const CATEGORIES = [
  "React",
  "JavaScript",
  "TypeScript",
  "Node.js",
  "CSS",
  "Database",
  "Tools",
  "Deployment",
  "Other",
];

// BlogForm receives:
//   initialData → pre-filled data when editing (null/empty when adding)
//   onSubmit    → function called with form data when form is submitted
//   isLoading   → boolean to show loading state on submit button
//   submitLabel → text for the submit button ("Add Blog" or "Update Blog")
const BlogForm = ({ initialData = null, onSubmit, isLoading, submitLabel = "Publish Blog" }) => {
  // ── Form State ────────────────────────────────────────────────────────────
  // Each form field has its own piece of state.
  // When the user types, onChange updates the state, which re-renders the input.
  // This is called a "controlled component" pattern.
  const [formData, setFormData] = useState({
    title: "",
    author: "",
    category: "",
    image: "",
    description: "",
  });

  // State for validation error messages
  const [errors, setErrors] = useState({});

  // ── useEffect for Edit Mode ───────────────────────────────────────────────
  // When the component receives initialData (e.g., from EditBlog page),
  // we populate the form fields with the existing blog data.
  //
  // The dependency array [initialData] means this effect runs:
  //   1. Once when the component first mounts
  //   2. Again whenever initialData changes
  useEffect(() => {
    if (initialData) {
      // Pre-fill form with the blog data we're editing
      setFormData({
        title: initialData.title || "",
        author: initialData.author || "",
        category: initialData.category || "",
        image: initialData.image || "",
        description: initialData.description || "",
      });
    }
  }, [initialData]); // Re-run this effect when initialData changes

  // ── Controlled Input Handler ──────────────────────────────────────────────
  // A single handler for ALL form inputs.
  // We use the input's "name" attribute to know which state field to update.
  // The spread operator {...formData} keeps all existing fields,
  // then [name]: value updates only the changed field.
  const handleChange = (e) => {
    const { name, value } = e.target; // Destructure name and value from event

    // Update formData state — only the changed field, keep others the same
    setFormData((prev) => ({ ...prev, [name]: value }));

    // Clear the error for this field when user starts typing
    if (errors[name]) {
      setErrors((prev) => ({ ...prev, [name]: "" }));
    }
  };

  // ── Form Validation ───────────────────────────────────────────────────────
  // Validates all fields and returns true if form is valid, false otherwise.
  // We collect ALL errors at once so the user sees all issues simultaneously.
  const validateForm = () => {
    const newErrors = {};

    // Title validation
    if (!formData.title.trim()) {
      newErrors.title = "Title is required.";
    } else if (formData.title.trim().length < 5) {
      newErrors.title = "Title must be at least 5 characters.";
    }

    // Author validation
    if (!formData.author.trim()) {
      newErrors.author = "Author name is required.";
    }

    // Category validation
    if (!formData.category) {
      newErrors.category = "Please select a category.";
    }

    // Image URL validation
    if (!formData.image.trim()) {
      newErrors.image = "Image URL is required.";
    } else {
      // Basic URL format check using a URL constructor
      try {
        new URL(formData.image); // Throws if URL is invalid
      } catch {
        newErrors.image = "Please enter a valid URL (e.g., https://example.com/image.jpg).";
      }
    }

    // Description validation
    if (!formData.description.trim()) {
      newErrors.description = "Description is required.";
    } else if (formData.description.trim().length < 50) {
      newErrors.description = "Description must be at least 50 characters.";
    }

    setErrors(newErrors); // Update errors state to show error messages

    // Return true if no errors (empty object), false if any errors exist
    return Object.keys(newErrors).length === 0;
  };

  // ── Form Submit Handler ───────────────────────────────────────────────────
  // Called when the form's submit button is clicked.
  // e.preventDefault() stops the browser's default form submission (page reload).
  const handleSubmit = (e) => {
    e.preventDefault(); // Prevent default browser form submission

    // Run validation — if invalid, stop here (don't call onSubmit)
    if (!validateForm()) return;

    // If valid, call the parent's onSubmit function with the form data
    // We also include a timestamp for new blogs (edit keeps original)
    onSubmit({
      ...formData,
      title: formData.title.trim(),
      author: formData.author.trim(),
      description: formData.description.trim(),
    });
  };

  // Calculate remaining characters for the description counter
  const remainingChars = MAX_DESCRIPTION_LENGTH - formData.description.length;

  return (
    <form className="blog-form" onSubmit={handleSubmit} noValidate>
      {/* noValidate disables browser's built-in validation so we control it */}

      {/* ── Title Field ───────────────────────────────────────────────── */}
      <div className="form-group">
        <label htmlFor="title" className="form-label">
          Blog Title <span className="required">*</span>
        </label>
        <input
          type="text"
          id="title"
          name="title"             // Used by handleChange to identify which field
          value={formData.title}   // Controlled: value always matches state
          onChange={handleChange}  // Updates state on every keystroke
          className={`form-input ${errors.title ? "input-error" : ""}`}
          placeholder="Enter a descriptive blog title..."
          maxLength={200}
        />
        {/* Conditional rendering: only show error if errors.title exists */}
        {errors.title && <span className="error-message">⚠️ {errors.title}</span>}
      </div>

      {/* ── Author Field ──────────────────────────────────────────────── */}
      <div className="form-group">
        <label htmlFor="author" className="form-label">
          Author Name <span className="required">*</span>
        </label>
        <input
          type="text"
          id="author"
          name="author"
          value={formData.author}
          onChange={handleChange}
          className={`form-input ${errors.author ? "input-error" : ""}`}
          placeholder="Your full name..."
        />
        {errors.author && <span className="error-message">⚠️ {errors.author}</span>}
      </div>

      {/* ── Category Field (dropdown select) ──────────────────────────── */}
      <div className="form-group">
        <label htmlFor="category" className="form-label">
          Category <span className="required">*</span>
        </label>
        <select
          id="category"
          name="category"
          value={formData.category}
          onChange={handleChange}
          className={`form-input form-select ${errors.category ? "input-error" : ""}`}
        >
          <option value="">-- Select Category --</option>
          {/* Render category options dynamically from the CATEGORIES array */}
          {CATEGORIES.map((cat) => (
            <option key={cat} value={cat}>
              {cat}
            </option>
          ))}
        </select>
        {errors.category && <span className="error-message">⚠️ {errors.category}</span>}
      </div>

      {/* ── Image URL Field with Live Preview ─────────────────────────── */}
      <div className="form-group">
        <label htmlFor="image" className="form-label">
          Image URL <span className="required">*</span>
        </label>
        <input
          type="url"
          id="image"
          name="image"
          value={formData.image}
          onChange={handleChange}
          className={`form-input ${errors.image ? "input-error" : ""}`}
          placeholder="https://example.com/image.jpg"
        />
        {errors.image && <span className="error-message">⚠️ {errors.image}</span>}

        {/* Image Preview: only shown when a URL is typed */}
        {/* This is a conditional rendering example using && operator */}
        {formData.image && (
          <div className="image-preview-container">
            <p className="preview-label">Preview:</p>
            <img
              src={formData.image}
              alt="Preview"
              className="image-preview"
              // If preview fails to load, hide it
              onError={(e) => {
                e.target.style.display = "none";
              }}
              onLoad={(e) => {
                e.target.style.display = "block";
              }}
            />
          </div>
        )}
      </div>

      {/* ── Description Field with Character Counter ──────────────────── */}
      <div className="form-group">
        <label htmlFor="description" className="form-label">
          Description <span className="required">*</span>
        </label>
        <textarea
          id="description"
          name="description"
          value={formData.description}
          onChange={handleChange}
          className={`form-input form-textarea ${errors.description ? "input-error" : ""}`}
          placeholder="Write your blog content here... (minimum 50 characters)"
          maxLength={MAX_DESCRIPTION_LENGTH}
          rows={8}
        />
        {errors.description && (
          <span className="error-message">⚠️ {errors.description}</span>
        )}

        {/* Character counter: changes color as user approaches the limit */}
        <div className={`char-counter ${remainingChars < 100 ? "char-warning" : ""} ${remainingChars < 20 ? "char-danger" : ""}`}>
          {formData.description.length} / {MAX_DESCRIPTION_LENGTH} characters
          {remainingChars < 100 && ` (${remainingChars} remaining)`}
        </div>
      </div>

      {/* ── Submit Button ─────────────────────────────────────────────── */}
      <div className="form-actions">
        <button
          type="submit"
          className="btn btn-primary btn-submit"
          disabled={isLoading} // Disable button while submitting to prevent double clicks
        >
          {/* Show different text based on loading state */}
          {isLoading ? "⏳ Saving..." : `🚀 ${submitLabel}`}
        </button>

        {/* Go back link — uses browser history */}
        <button
          type="button"
          className="btn btn-secondary"
          onClick={() => window.history.back()}
        >
          ← Cancel
        </button>
      </div>
    </form>
  );
};

export default BlogForm;
