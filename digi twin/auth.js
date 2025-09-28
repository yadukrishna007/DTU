// =======================
// auth.js
// =======================

// Simulate user login (normally this comes from backend)
function loginUser(email) {
  localStorage.setItem("loggedInUser", email);
}

// Simulate logout
function logoutUser() {
  localStorage.removeItem("loggedInUser");
  window.location.href = "index.html"; // redirect to landing page
}

// Check if user is logged in
function isLoggedIn() {
  return !!localStorage.getItem("loggedInUser");
}

// Protect pages: call this in protected pages (twins.html, analytics.html, etc.)
function requireAuth() {
  if (!isLoggedIn()) {
    window.location.href = "login.html"; // redirect if not logged in
  }
}

// Attach CTA button behavior (index page use only)
function protectLinks() {
  document.querySelectorAll("a[data-protected], button[data-protected]").forEach(link => {
    link.addEventListener("click", (e) => {
      if (!isLoggedIn()) {
        e.preventDefault();
        window.location.href = "login.html";
      }
    });
  });
}

// Run on page load
document.addEventListener("DOMContentLoaded", () => {
  protectLinks();
});
