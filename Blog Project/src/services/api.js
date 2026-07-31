// =============================================================================
// src/services/api.js
// =============================================================================
// This file contains ALL API calls to the JSON Server backend.
// We use the Fetch API (built into modern browsers) to make HTTP requests.
//
// BASE URL: The JSON Server runs on port 5000 locally.
// All blog endpoints start with http://localhost:5000/blogs
//
// HTTP Methods used in this file:
//   GET    → Fetch data (read)
//   POST   → Create new data
//   PUT    → Replace/update entire record
//   PATCH  → Update only specific fields of a record
//   DELETE → Remove a record
// =============================================================================

// The base URL for the JSON Server API.
// JSON Server automatically creates REST endpoints from db.json
const BASE_URL = "http://localhost:5000";

// ─────────────────────────────────────────────────────────────────────────────
// GET  → Fetch ALL blogs (with optional search, filter, sort, pagination)
// ─────────────────────────────────────────────────────────────────────────────
// JSON Server supports query parameters out of the box:
//   ?q=react          → Full-text search across all fields
//   ?author=Alice     → Filter by author field
//   ?category=React   → Filter by category field
//   ?_sort=title      → Sort by field name
//   ?_order=asc|desc  → Sort direction
//   ?_page=1          → Page number (for pagination)
//   ?_limit=5         → Number of items per page
//
// The response headers will include 'X-Total-Count' which tells us
// the total number of records (used to calculate total pages).

export const fetchBlogs = async ({
  search = "",      // search term (searches across all fields)
  category = "",    // filter by category
  sort = "createdAt", // field to sort by
  order = "desc",   // sort direction: 'asc' or 'desc'
  page = 1,         // current page number
  limit = 5,        // blogs per page
} = {}) => {
  // Build query parameters dynamically
  const params = new URLSearchParams();

  // If user typed something in the search box, use JSON Server's full-text search
  if (search) params.append("q", search);

  // If a category filter is selected, filter by category field
  if (category) params.append("category", category);

  // Sorting parameters
  params.append("_sort", sort);
  params.append("_order", order);

  // Pagination parameters
  params.append("_page", page);
  params.append("_limit", limit);

  // Construct the final URL with all query parameters
  const url = `${BASE_URL}/blogs?${params.toString()}`;

  // Make the HTTP GET request using the Fetch API
  // fetch() returns a Promise that resolves to a Response object
  const response = await fetch(url);

  // Check if the request was successful (status code 200-299)
  if (!response.ok) {
    throw new Error(`Failed to fetch blogs: ${response.status}`);
  }

  // JSON Server sends the total count in a response header
  // We use this to calculate how many pages of results exist
  const totalCount = parseInt(response.headers.get("X-Total-Count") || "0");

  // Parse the JSON response body into a JavaScript array
  const data = await response.json();

  // Return both the blogs array and the total count
  return { blogs: data, totalCount };
};

// ─────────────────────────────────────────────────────────────────────────────
// GET  → Fetch a SINGLE blog by its ID
// ─────────────────────────────────────────────────────────────────────────────
// JSON Server creates a GET /blogs/:id endpoint automatically.
// Example: GET http://localhost:5000/blogs/3 returns the blog with id=3

export const fetchBlogById = async (id) => {
  const response = await fetch(`${BASE_URL}/blogs/${id}`);

  // If the blog doesn't exist, JSON Server returns 404
  if (!response.ok) {
    throw new Error(`Blog not found: ${response.status}`);
  }

  // Parse and return the blog object
  return response.json();
};

// ─────────────────────────────────────────────────────────────────────────────
// POST → Create a NEW blog
// ─────────────────────────────────────────────────────────────────────────────
// POST requests send data IN THE REQUEST BODY (not in the URL).
// We need to:
//   1. Set method to "POST"
//   2. Set Content-Type header to tell server we're sending JSON
//   3. Convert our JS object to a JSON string using JSON.stringify()
//
// JSON Server will automatically assign a new unique ID to the created blog.
// It returns the newly created blog object with the assigned ID.

export const createBlog = async (blogData) => {
  const response = await fetch(`${BASE_URL}/blogs`, {
    method: "POST",               // HTTP method
    headers: {
      "Content-Type": "application/json", // Tell the server we're sending JSON
    },
    body: JSON.stringify(blogData), // Convert JS object to JSON string
  });

  if (!response.ok) {
    throw new Error(`Failed to create blog: ${response.status}`);
  }

  // Returns the newly created blog (with its assigned ID)
  return response.json();
};

// ─────────────────────────────────────────────────────────────────────────────
// PUT  → REPLACE an entire blog record
// ─────────────────────────────────────────────────────────────────────────────
// PUT is used to completely replace an existing resource.
// All fields must be provided — any fields you omit will be removed.
// This is why we use PUT for the "Edit Blog" page where the user updates
// ALL fields of the blog at once.
//
// Example: PUT http://localhost:5000/blogs/3 with full blog data in body

export const updateBlog = async (id, blogData) => {
  const response = await fetch(`${BASE_URL}/blogs/${id}`, {
    method: "PUT",                 // HTTP method = PUT (full replacement)
    headers: {
      "Content-Type": "application/json",
    },
    body: JSON.stringify(blogData), // Complete blog data (all fields)
  });

  if (!response.ok) {
    throw new Error(`Failed to update blog: ${response.status}`);
  }

  // Returns the updated blog object
  return response.json();
};

// ─────────────────────────────────────────────────────────────────────────────
// PATCH → UPDATE only SPECIFIC FIELDS of a blog record
// ─────────────────────────────────────────────────────────────────────────────
// PATCH is used for PARTIAL updates — you only send the fields you want to change.
// Unlike PUT, any fields you don't include will remain unchanged.
//
// Example use cases:
//   - Update only the category: { category: "JavaScript" }
//   - Update only the title:    { title: "New Title" }
//   - Update only the author:   { author: "New Author" }
//
// Example: PATCH http://localhost:5000/blogs/3 with { "category": "CSS" }

export const patchBlog = async (id, partialData) => {
  const response = await fetch(`${BASE_URL}/blogs/${id}`, {
    method: "PATCH",                 // HTTP method = PATCH (partial update)
    headers: {
      "Content-Type": "application/json",
    },
    body: JSON.stringify(partialData), // Only the fields to update
  });

  if (!response.ok) {
    throw new Error(`Failed to patch blog: ${response.status}`);
  }

  // Returns the updated blog with all fields (both changed and unchanged)
  return response.json();
};

// ─────────────────────────────────────────────────────────────────────────────
// DELETE → Remove a blog by ID
// ─────────────────────────────────────────────────────────────────────────────
// DELETE requests remove the resource identified by the URL.
// No request body is needed — the ID in the URL is enough.
//
// Example: DELETE http://localhost:5000/blogs/3 removes the blog with id=3
// JSON Server returns 200 OK with an empty object {} on success.

export const deleteBlog = async (id) => {
  const response = await fetch(`${BASE_URL}/blogs/${id}`, {
    method: "DELETE", // HTTP method = DELETE
  });

  if (!response.ok) {
    throw new Error(`Failed to delete blog: ${response.status}`);
  }

  // Returns an empty object {} on success
  return response.json();
};

// ─────────────────────────────────────────────────────────────────────────────
// Helper → Fetch all unique categories from blogs
// ─────────────────────────────────────────────────────────────────────────────
// This fetches all blogs and extracts the unique category values.
// Used to populate the category filter dropdown in the search bar.

export const fetchCategories = async () => {
  const response = await fetch(`${BASE_URL}/blogs`);

  if (!response.ok) {
    throw new Error("Failed to fetch categories");
  }

  const blogs = await response.json();

  // Extract categories, remove duplicates using Set, convert back to array
  const categories = [...new Set(blogs.map((blog) => blog.category))];

  return categories.sort(); // Return alphabetically sorted
};
