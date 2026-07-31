// =============================================================================
// src/components/Pagination.jsx
// =============================================================================
// Pagination displays navigation controls (Previous / Next) for the blog list.
// It shows which page the user is on and the total number of pages.
//
// How Pagination works with JSON Server:
//   - JSON Server accepts: ?_page=1&_limit=5
//   - It returns 5 blogs starting from page 1
//   - The response header "X-Total-Count" tells us how many total blogs exist
//   - We calculate: totalPages = Math.ceil(totalCount / limit)
//
// Key Concepts:
//   - Props: All pagination data comes from the parent (Home.jsx)
//   - Conditional Rendering: Buttons are disabled at boundaries
//   - Math.ceil: Rounds UP so partial pages still get their own page
//     Example: 13 blogs / 5 per page = 2.6 → ceil → 3 pages
// =============================================================================

// Pagination receives:
//   currentPage  → the page we're currently on (1-indexed)
//   totalCount   → total number of blogs matching the query
//   limit        → how many blogs per page (default 5)
//   onPageChange → function to call when user clicks Previous or Next
const Pagination = ({ currentPage, totalCount, limit = 5, onPageChange }) => {
  // Calculate total number of pages
  // Math.ceil rounds up so that remainder items get their own page
  const totalPages = Math.ceil(totalCount / limit);

  // Don't render the pagination component at all if there's only 1 page
  if (totalPages <= 1) return null;

  // Whether we can go to the previous or next page
  const canGoPrev = currentPage > 1;         // Can go back if not on page 1
  const canGoNext = currentPage < totalPages; // Can go forward if not on last page

  return (
    <div className="pagination-container">
      {/* ── Page Info ─────────────────────────────────────────────────── */}
      <span className="pagination-info">
        Page <strong>{currentPage}</strong> of <strong>{totalPages}</strong>
        <span className="pagination-total"> ({totalCount} blogs)</span>
      </span>

      <div className="pagination-controls">
        {/* ── Previous Button ───────────────────────────────────────────── */}
        <button
          className="btn-page"
          onClick={() => onPageChange(currentPage - 1)} // Go back one page
          disabled={!canGoPrev} // Disabled when on page 1
          aria-label="Previous page"
        >
          ← Previous
        </button>

        {/* ── Page Number Buttons ───────────────────────────────────────── */}
        {/* Generate an array of page numbers and render a button for each */}
        {Array.from({ length: totalPages }, (_, i) => i + 1).map((pageNum) => {
          // Only show nearby page numbers to avoid too many buttons
          // Always show: first page, last page, current page, and ±1 around current
          const isNearCurrent = Math.abs(pageNum - currentPage) <= 1;
          const isFirstOrLast = pageNum === 1 || pageNum === totalPages;

          if (!isNearCurrent && !isFirstOrLast) {
            // Show ellipsis (...) for skipped page ranges
            if (pageNum === 2 || pageNum === totalPages - 1) {
              return <span key={pageNum} className="page-ellipsis">…</span>;
            }
            return null;
          }

          return (
            <button
              key={pageNum}
              className={`btn-page ${pageNum === currentPage ? "btn-page-active" : ""}`}
              onClick={() => onPageChange(pageNum)}
              aria-label={`Go to page ${pageNum}`}
              aria-current={pageNum === currentPage ? "page" : undefined}
            >
              {pageNum}
            </button>
          );
        })}

        {/* ── Next Button ───────────────────────────────────────────────── */}
        <button
          className="btn-page"
          onClick={() => onPageChange(currentPage + 1)} // Go forward one page
          disabled={!canGoNext} // Disabled when on the last page
          aria-label="Next page"
        >
          Next →
        </button>
      </div>
    </div>
  );
};

export default Pagination;
