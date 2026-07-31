// =============================================================================
// src/components/BlogCard.jsx
// =============================================================================
// BlogCard displays a single blog post as a card in the blog listing grid.
// It receives blog data as PROPS from its parent component (BlogList).
//
// Key React Concepts Used Here:
//   - Props: Data passed FROM a parent component TO a child component.
//     Think of props like function arguments — the parent calls BlogCard
//     and passes the blog object as a "prop".
//   - Event Handling: The delete button uses onClick to trigger the delete.
//   - Conditional Rendering: We show different content based on conditions.
// =============================================================================

import { Link } from "react-router-dom"; // Link navigates without page reload

// BlogCard receives three props from BlogList:
//   blog     → the blog object (id, title, author, category, image, etc.)
//   onDelete → a function to call when the delete button is clicked
const BlogCard = ({ blog, onDelete }) => {
  // Format the createdAt date into a human-readable string
  // new Date() converts the ISO string to a Date object
  // toLocaleDateString() formats it as "January 10, 2024"
  const formattedDate = new Date(blog.createdAt).toLocaleDateString("en-US", {
    year: "numeric",
    month: "long",
    day: "numeric",
  });

  // Truncate description to 120 characters so cards look uniform
  // If description is longer than 120 chars, add "..." at the end
  const shortDescription =
    blog.description.length > 120
      ? blog.description.substring(0, 120) + "..."
      : blog.description;

  return (
    // The card container — has hover effects via CSS
    <article className="blog-card">
      {/* ── Card Image ──────────────────────────────────────────────────── */}
      <div className="card-image-wrapper">
        <img
          src={blog.image}
          alt={blog.title}          // Alt text for accessibility and SEO
          className="card-image"
          // If image fails to load, show a placeholder gradient
          onError={(e) => {
            e.target.style.display = "none";
            e.target.parentElement.classList.add("image-error");
          }}
        />
        {/* Category badge overlaid on top of the image */}
        <span className="category-badge">{blog.category}</span>
      </div>

      {/* ── Card Body ───────────────────────────────────────────────────── */}
      <div className="card-body">
        {/* Meta info row: author and date */}
        <div className="card-meta">
          <span className="card-author">👤 {blog.author}</span>
          <span className="card-date">📅 {formattedDate}</span>
        </div>

        {/* Blog title — clicking takes user to the View Blog page */}
        <h2 className="card-title">
          <Link to={`/blog/${blog.id}`} className="card-title-link">
            {blog.title}
          </Link>
        </h2>

        {/* Truncated description */}
        <p className="card-description">{shortDescription}</p>
      </div>

      {/* ── Card Footer with Action Buttons ─────────────────────────────── */}
      <div className="card-footer">
        {/* READ MORE → navigates to ViewBlog page */}
        <Link to={`/blog/${blog.id}`} className="btn btn-view">
          Read More →
        </Link>

        {/* EDIT → navigates to EditBlog page with the blog's ID in the URL */}
        <Link to={`/edit/${blog.id}`} className="btn btn-edit">
          ✏️ Edit
        </Link>

        {/* DELETE → calls the onDelete function passed down from the parent */}
        {/* We wrap in an arrow function so it doesn't fire immediately on render */}
        <button
          className="btn btn-delete"
          onClick={() => onDelete(blog.id, blog.title)}
        >
          🗑️ Delete
        </button>
      </div>
    </article>
  );
};

export default BlogCard;
