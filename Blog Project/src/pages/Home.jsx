// =============================================================================
// src/pages/Home.jsx
// =============================================================================
// Home is the main page of the app. It:
//   1. Manages all search, filter, sort, and pagination state
//   2. Fetches blogs from JSON Server using the Fetch API
//   3. Renders the SearchBar, BlogList, and Pagination components
//   4. Handles blog deletion with a confirmation dialog
//
// Key React Concepts:
//   - useState: Multiple state variables for search, category, sort, page, etc.
//   - useEffect: Triggers the API call whenever search/sort/page state changes
//   - useCallback is NOT used here (kept simple for beginners)
//   - Lifting State Up: SearchBar and Pagination receive state values as props
//     and call callback functions to update state in this parent component
// =============================================================================

import { useState, useEffect } from "react";
import BlogList from "../components/BlogList";
import SearchBar, { SORT_OPTIONS } from "../components/SearchBar";
import Pagination from "../components/Pagination";
import Loader from "../components/Loader";
import { fetchBlogs, fetchCategories, deleteBlog } from "../services/api";

// Number of blogs to show per page
const BLOGS_PER_PAGE = 5;

const Home = () => {
  // ── State Variables ─────────────────────────────────────────────────────
  // Each piece of state is a separate useState call.
  // React re-renders the component whenever any of these change.

  const [blogs, setBlogs] = useState([]);          // Array of blog objects from API
  const [totalCount, setTotalCount] = useState(0); // Total blogs matching query
  const [categories, setCategories] = useState([]); // Available category options
  const [isLoading, setIsLoading] = useState(true); // Whether a request is in progress
  const [error, setError] = useState(null);          // Error message if request fails

  // Search, filter, sort, and pagination state
  const [search, setSearch] = useState("");                 // Search text input
  const [category, setCategory] = useState("");             // Selected category filter
  const [sortValue, setSortValue] = useState("createdAt-desc"); // Current sort option
  const [currentPage, setCurrentPage] = useState(1);        // Current page number

  // Delete confirmation modal state
  const [deleteModal, setDeleteModal] = useState({
    show: false,   // Whether to show the modal
    blogId: null,  // ID of blog to delete
    blogTitle: "", // Title of blog to delete (shown in confirmation message)
  });
  const [isDeleting, setIsDeleting] = useState(false); // Whether delete is in progress

  // ── Parse sort/order from sortValue string ───────────────────────────────
  // sortValue is "createdAt-desc" → we need separate sort="createdAt" order="desc"
  const currentSortOption = SORT_OPTIONS.find((opt) => opt.value === sortValue)
    || SORT_OPTIONS[0];
  const { sort, order } = currentSortOption;

  // ── Fetch Categories (once on mount) ────────────────────────────────────
  // This useEffect has an empty dependency array [] so it only runs ONCE
  // when the component first mounts (appears on screen).
  useEffect(() => {
    const loadCategories = async () => {
      try {
        const cats = await fetchCategories();
        setCategories(cats);
      } catch (err) {
        console.error("Failed to load categories:", err);
      }
    };
    loadCategories();
  }, []); // Empty array = run once on mount only

  // ── Fetch Blogs (runs whenever search/filter/sort/page changes) ──────────
  // This useEffect dependency array lists the variables it "watches".
  // Whenever any of these values change, React re-runs this effect.
  // This is how we get live search results — as the user types, search changes,
  // which triggers this effect, which fetches filtered results from JSON Server.
  useEffect(() => {
    const loadBlogs = async () => {
      setIsLoading(true); // Show loading spinner
      setError(null);     // Clear any previous error

      try {
        // Call our API service function with current search/filter/sort/page state
        const { blogs: fetchedBlogs, totalCount: count } = await fetchBlogs({
          search,
          category,
          sort,
          order,
          page: currentPage,
          limit: BLOGS_PER_PAGE,
        });

        setBlogs(fetchedBlogs);   // Update blogs state with fetched data
        setTotalCount(count);     // Update total count for pagination
      } catch (err) {
        // If the fetch fails (e.g., JSON Server not running), show error message
        setError(
          "⚠️ Could not connect to the server. Make sure JSON Server is running on port 5000."
        );
        console.error("Failed to fetch blogs:", err);
      } finally {
        // finally block ALWAYS runs — whether fetch succeeded or failed
        setIsLoading(false); // Hide loading spinner
      }
    };

    loadBlogs();
  // Dependency array: re-run whenever any of these values change
  }, [search, category, sort, order, currentPage]);

  // ── Search Handler ───────────────────────────────────────────────────────
  // When user types in search box, reset to page 1 and update search state
  const handleSearch = (value) => {
    setSearch(value);
    setCurrentPage(1); // Always go back to page 1 when search changes
  };

  // ── Category Filter Handler ──────────────────────────────────────────────
  const handleCategory = (value) => {
    setCategory(value);
    setCurrentPage(1); // Reset to page 1 when filter changes
  };

  // ── Sort Handler ─────────────────────────────────────────────────────────
  const handleSort = (value) => {
    setSortValue(value);
    setCurrentPage(1); // Reset to page 1 when sort changes
  };

  // ── Delete Handler (opens confirmation modal) ─────────────────────────────
  // Instead of deleting immediately, we show a confirmation dialog first
  const handleDeleteClick = (id, title) => {
    setDeleteModal({ show: true, blogId: id, blogTitle: title });
  };

  // ── Confirm Delete ───────────────────────────────────────────────────────
  // Called when user clicks "Yes, Delete" in the confirmation modal
  const handleConfirmDelete = async () => {
    setIsDeleting(true);
    try {
      // Call DELETE API — removes the blog from JSON Server (db.json)
      await deleteBlog(deleteModal.blogId);

      // After deletion, close the modal and refresh the blog list
      setDeleteModal({ show: false, blogId: null, blogTitle: "" });

      // Re-fetch blogs to update the list
      // If we deleted the last item on a page > 1, go back one page
      if (blogs.length === 1 && currentPage > 1) {
        setCurrentPage((prev) => prev - 1);
      } else {
        // Trigger a re-fetch by updating a state variable that's in the useEffect deps
        // We do this by briefly changing and restoring the search value
        // A simpler approach: use a "refresh counter" state variable
        setSearch((prev) => prev); // This won't work, so instead:
        // Better: add a refreshKey state to force re-fetch
        setBlogs((prev) => prev.filter((b) => b.id !== deleteModal.blogId));
        setTotalCount((prev) => prev - 1);
      }
    } catch (err) {
      alert("Failed to delete the blog. Please try again.");
      console.error(err);
    } finally {
      setIsDeleting(false);
    }
  };

  // ── Cancel Delete ────────────────────────────────────────────────────────
  const handleCancelDelete = () => {
    setDeleteModal({ show: false, blogId: null, blogTitle: "" });
  };

  // ── Render ───────────────────────────────────────────────────────────────
  return (
    <main className="page-container">
      {/* ── Page Header ───────────────────────────────────────────────── */}
      <div className="page-header">
        <h1 className="page-title">📰 Blog Posts</h1>
        <p className="page-subtitle">
          Explore tutorials and articles on modern web development.
        </p>
      </div>

      {/* ── Search, Filter & Sort Controls ───────────────────────────── */}
      <SearchBar
        search={search}
        onSearch={handleSearch}
        category={category}
        onCategory={handleCategory}
        sortValue={sortValue}
        onSort={handleSort}
        categories={categories}
        totalCount={totalCount}
      />

      {/* ── Error Message ─────────────────────────────────────────────── */}
      {/* Conditional rendering: only show if error is not null */}
      {error && (
        <div className="error-banner">
          <p>{error}</p>
          <p className="error-hint">
            Run this command in a new terminal: <code>npm run server</code>
          </p>
        </div>
      )}

      {/* ── Blog List or Loader ───────────────────────────────────────── */}
      {/* Show Loader while loading, otherwise show the blog list */}
      {isLoading ? (
        <Loader />
      ) : (
        <>
          <BlogList blogs={blogs} onDelete={handleDeleteClick} />

          {/* ── Pagination ─────────────────────────────────────────────── */}
          <Pagination
            currentPage={currentPage}
            totalCount={totalCount}
            limit={BLOGS_PER_PAGE}
            onPageChange={setCurrentPage}
          />
        </>
      )}

      {/* ── Delete Confirmation Modal ─────────────────────────────────── */}
      {/* This modal overlays the page when deleteModal.show is true */}
      {deleteModal.show && (
        <div className="modal-overlay" role="dialog" aria-modal="true">
          <div className="modal">
            <div className="modal-icon">🗑️</div>
            <h3 className="modal-title">Delete Blog Post?</h3>
            <p className="modal-message">
              Are you sure you want to delete{" "}
              <strong>"{deleteModal.blogTitle}"</strong>?
              <br />
              <span className="modal-warning">This action cannot be undone.</span>
            </p>
            <div className="modal-actions">
              <button
                className="btn btn-danger"
                onClick={handleConfirmDelete}
                disabled={isDeleting}
              >
                {isDeleting ? "⏳ Deleting..." : "🗑️ Yes, Delete"}
              </button>
              <button
                className="btn btn-secondary"
                onClick={handleCancelDelete}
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

export default Home;
