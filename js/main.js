
// Connectly - Shared JavaScript

// Get logged-in user
function getCurrentUser() {
    return JSON.parse(sessionStorage.getItem("connectlyCurrentUser") || "null");
}

// Check login session
function requireLogin() {
    const user = getCurrentUser();

    if (!user) {
        window.location.href = "index.html";
        return null;
    }

    return user;
}

// Logout
function logoutUser() {
    sessionStorage.removeItem("connectlyCurrentUser");
    window.location.href = "index.html";
}

// Global search
function setupGlobalSearch() {
    const searchInput = document.getElementById("globalSearch");

    if (!searchInput) return;

    searchInput.addEventListener("keydown", event => {
        if (event.key === "Enter" && searchInput.value.trim()) {
            window.location.href =
                "explore.html?search=" +
                encodeURIComponent(searchInput.value.trim());
        }
    });
}

// Shared logout buttons
function setupLogout() {
    const logoutButton = document.getElementById("logoutBtn");

    if (logoutButton) {
        logoutButton.addEventListener("click", logoutUser);
    }
}

// Initialize shared features
document.addEventListener("DOMContentLoaded", () => {
    setupGlobalSearch();
});
