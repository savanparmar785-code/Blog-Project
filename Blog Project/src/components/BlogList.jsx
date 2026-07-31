// =============================================================================
// src/components/BlogList.jsx
// =============================================================================
// BlogList is a container component that renders the grid of BlogCard components.
// It handles two states:
//   1. Blogs exist → render a grid of BlogCard components
//   2. No blogs found → render an empty state message
//
// Key React Concepts Used Here:
//   - Lists and Keys: When rendering arrays in React, each item needs a unique
//     "key" prop. React uses keys to efficiently update the DOM when items
//     are added, removed, or reordered. We use blog.id as the key.
//   - Conditional Rendering: Using a ternary operator to show either the
//     blog grid or the empty state message.
//   - Props: BlogList receives blogs and onDelete from Home.jsx
// =============================================================================

import BlogCard from "./BlogCard"; // Import the BlogCard component

// BlogList receives two props:
//   blogs    → array of blog objects to display
//   onDelete → function to call when a blog's delete button is clicked
const BlogList = ({ blogs, onDelete }) => {
  // ── Conditional Rendering ────────────────────────────────────────────────
  // If blogs array is empty (length === 0), show the empty state
  // Otherwise, render the grid of blog cards
  if (blogs.length === 0) {
    return (
      // Empty state: shown when no blogs match the search/filter criteria
      <div className="empty-state">
        <div className="empty-icon">📭</div>
        <h3 className="empty-title">No Blogs Found</h3>
        <p className="empty-message">
          Try adjusting your search or filter criteria, or{" "}
          <a href="/add" className="empty-link">
            create your first blog post
          </a>
          .
        </p>
      </div>
    );
  }

  return (
    // The grid container — CSS grid makes the cards layout in columns
    <div className="blog-grid">
      {/*
        ── Rendering a List in React ──────────────────────────────────────────
        We use the .map() method to loop over the blogs array and create
        a BlogCard for each blog.

        The "key" prop is REQUIRED when rendering lists. React uses it to
        identify which items have changed, been added, or removed.
        Always use a stable, unique identifier (like blog.id) as the key.
        Never use the array index as a key if the list can reorder.
      */}
      {blogs.map((blog) => (
        <BlogCard
          key={blog.id}    // Unique key for React's reconciliation algorithm
          blog={blog}      // Pass the entire blog object as a prop
          onDelete={onDelete} // Pass the delete handler down to each card
        />
      ))}
    </div>
  );
};

export default BlogList;
