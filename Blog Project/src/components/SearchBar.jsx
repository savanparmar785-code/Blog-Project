// =============================================================================
// src/components/SearchBar.jsx
// =============================================================================
// SearchBar provides controls for users to:
//   1. Search blogs by keyword (searches title, author, category, description)
//   2. Filter blogs by category
//   3. Sort blogs by different fields and directions
//
// How it works with JSON Server:
//   - Search → ?q=keyword          (full-text search)
//   - Category filter → ?category=React (filter by field)
//   - Sort → ?_sort=title&_order=asc  (sort by field and direction)
//
// Key React Concepts:
//   - Controlled Components: All inputs are tied to state from parent (Home.jsx)
//   - Props and Callbacks: SearchBar receives state values as props and
//     calls parent functions to update them (lifting state up pattern)
//   - Lifting State Up: State lives in Home.jsx so it can be used for
//     the API call. SearchBar just displays controls and reports changes.
// =============================================================================

// Sort options array — each option has a label, sort field, and order direction
const SORT_OPTIONS = [
  { value: "createdAt-desc", label: "🕐 Newest First", sort: "createdAt", order: "desc" },
  { value: "createdAt-asc",  label: "🕐 Oldest First", sort: "createdAt", order: "asc" },
  { value: "title-asc",      label: "🔤 Title A → Z",  sort: "title",     order: "asc" },
  { value: "title-desc",     label: "🔤 Title Z → A",  sort: "title",     order: "desc" },
  { value: "author-asc",     label: "👤 Author A → Z", sort: "author",    order: "asc" },
];

// SearchBar receives all its values as props from Home.jsx
// and calls callback functions to report changes back up
const SearchBar = ({
  search,           // current search text
  onSearch,         // function to call when search text changes
  category,         // currently selected category
  onCategory,       // function to call when category changes
  sortValue,        // current sort option value (e.g., "title-asc")
  onSort,           // function to call when sort changes
  categories,       // array of available category options
  totalCount,       // total number of matching blogs
}) => {
  return (
    <div className="search-bar-container">
      {/* ── Results Count ─────────────────────────────────────────────── */}
      <div className="results-info">
        <span className="results-count">
          {totalCount} {totalCount === 1 ? "blog" : "blogs"} found
        </span>
      </div>

      <div className="search-controls">
        {/* ── Search Input ──────────────────────────────────────────────── */}
        <div className="search-input-wrapper">
          <span className="search-icon">🔍</span>
          <input
            type="text"
            className="search-input"
            placeholder="Search by title, author, or keyword..."
            value={search}                       // Controlled: value from parent state
            onChange={(e) => onSearch(e.target.value)} // Report change to parent
            aria-label="Search blogs"
          />
          {/* Clear button — only shown when there's text in the search box */}
          {search && (
            <button
              className="search-clear"
              onClick={() => onSearch("")} // Clear search by setting to empty string
              aria-label="Clear search"
            >
              ✕
            </button>
          )}
        </div>

        {/* ── Category Filter Dropdown ──────────────────────────────────── */}
        <select
          className="filter-select"
          value={category}
          onChange={(e) => onCategory(e.target.value)} // Report change to parent
          aria-label="Filter by category"
        >
          <option value="">📁 All Categories</option>
          {/* Render a dropdown option for each available category */}
          {categories.map((cat) => (
            <option key={cat} value={cat}>
              {cat}
            </option>
          ))}
        </select>

        {/* ── Sort Dropdown ─────────────────────────────────────────────── */}
        <select
          className="filter-select"
          value={sortValue}
          onChange={(e) => onSort(e.target.value)} // Report change to parent
          aria-label="Sort blogs"
        >
          {/* Render all sort options dynamically */}
          {SORT_OPTIONS.map((opt) => (
            <option key={opt.value} value={opt.value}>
              {opt.label}
            </option>
          ))}
        </select>
      </div>
    </div>
  );
};

// Export SORT_OPTIONS so Home.jsx can use it to extract sort/order values
export { SORT_OPTIONS };
export default SearchBar;
