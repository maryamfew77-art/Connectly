
// Connectly - Create Post

const currentUser = JSON.parse(sessionStorage.getItem("connectlyCurrentUser") || "null");

if (!currentUser) {
    window.location.href = "index.html";
}

// Elements
const postForm = document.getElementById("createPostForm");
const captionInput = document.getElementById("postCaption");
const categoryInput = document.getElementById("postCategory");
const imageInput = document.getElementById("postImage");

const characterCount = document.getElementById("characterCount");
const imagePreview = document.getElementById("imagePreview");
const previewImage = document.getElementById("previewImage");
const previewPostImage = document.getElementById("previewPostImage");
const uploadArea = document.getElementById("uploadArea");
const formMessage = document.getElementById("formMessage");
const publishBtn = document.getElementById("publishBtn");

let selectedImage = "";
let imageObjectUrl = "";

// Escape HTML
function escapeHTML(value = "") {
    return String(value).replace(/[&<>"']/g, char => ({
        "&": "&amp;",
        "<": "&lt;",
        ">": "&gt;",
        '"': "&quot;",
        "'": "&#39;"
    })[char]);
}

// Load user information
function loadCreatorInfo() {
    const fullName = currentUser.fullName || "Connectly User";
    const username = currentUser.username || "user";

    document.getElementById("creatorName").textContent = fullName;
    document.getElementById("previewName").textContent = fullName;
    document.getElementById("previewUsername").textContent = username;

    const initial = fullName.charAt(0).toUpperCase();

    document.getElementById("creatorAvatar").textContent = initial;
    document.getElementById("previewAvatar").textContent = initial;

    if (currentUser.profileImage) {
        const safeImage = escapeHTML(currentUser.profileImage);

        document.getElementById("creatorAvatar").innerHTML =
            `<img src="${safeImage}" alt="Profile">`;

        document.getElementById("previewAvatar").innerHTML =
            `<img src="${safeImage}" alt="Profile">`;
    }
}

// Live caption preview
captionInput.addEventListener("input", () => {
    const caption = captionInput.value;

    characterCount.textContent = `${caption.length} / 1000`;

    document.getElementById("previewCaption").textContent =
        caption.trim() || "Your post caption will appear here...";
});

// Live category preview
categoryInput.addEventListener("change", () => {
    document.getElementById("previewCategory").textContent =
        categoryInput.value || "Your category";
});

// Release previously selected image URL
function clearImagePreview() {
    if (imageObjectUrl) {
        URL.revokeObjectURL(imageObjectUrl);
        imageObjectUrl = "";
    }

    selectedImage = "";
    previewImage.src = "";
    previewPostImage.src = "";

    imagePreview.hidden = true;
    previewPostImage.hidden = true;
    uploadArea.hidden = false;
    imageInput.value = "";
}

// Image upload and preview
imageInput.addEventListener("change", () => {
    const file = imageInput.files[0];

    if (!file) return;

    const allowedTypes = ["image/jpeg", "image/png", "image/webp"];

    if (!allowedTypes.includes(file.type)) {
        alert("Please select a JPG, PNG or WEBP image.");
        imageInput.value = "";
        return;
    }

    // Limit upload size to 2 MB
    if (file.size > 2 * 1024 * 1024) {
        alert("Please choose an image smaller than 2 MB.");
        imageInput.value = "";
        return;
    }

    if (imageObjectUrl) {
        URL.revokeObjectURL(imageObjectUrl);
    }

    imageObjectUrl = URL.createObjectURL(file);

    const reader = new FileReader();

    reader.onload = event => {
        selectedImage = event.target.result;

        previewImage.src = selectedImage;
        previewPostImage.src = selectedImage;

        imagePreview.hidden = false;
        previewPostImage.hidden = false;
        uploadArea.hidden = true;
    };

    reader.onerror = () => {
        alert("Unable to read this image. Please try another one.");
        clearImagePreview();
    };

    reader.readAsDataURL(file);
});

// Remove selected image
document.getElementById("removeImageBtn").addEventListener("click", () => {
    clearImagePreview();
});

// Publish post
postForm.addEventListener("submit", event => {
    event.preventDefault();

    const caption = captionInput.value.trim();
    const category = categoryInput.value;

    if (!caption) {
        alert("Please write something before publishing.");
        return;
    }

    if (!category) {
        alert("Please select a post category.");
        return;
    }

    publishBtn.disabled = true;
    publishBtn.textContent = "Publishing...";

    try {
        const posts = JSON.parse(localStorage.getItem("connectlyPosts")) || [];

        const newPost = {
            id: "post-" + Date.now(),
            userId: currentUser.id,
            author: currentUser.fullName || "Connectly User",
            username: currentUser.username || "user",
            avatar: currentUser.profileImage || "",
            caption: caption,
            image: selectedImage,
            category: category,
            likes: 0,
            likedBy: [],
            comments: [],
            createdAt: new Date().toISOString()
        };

        posts.push(newPost);

        localStorage.setItem("connectlyPosts", JSON.stringify(posts));

        formMessage.style.color = "#269B70";
        formMessage.textContent = "Your post has been published!";

        setTimeout(() => {
            window.location.href = "home.html";
        }, 700);

    } catch (error) {
        console.error("Post publishing error:", error);

        formMessage.style.color = "#D34C72";
        formMessage.textContent =
            "Unable to publish. Your browser storage may be full.";

        publishBtn.disabled = false;
        publishBtn.textContent = "Publish Post →";
    }
});

// Logout
document.getElementById("logoutBtn").addEventListener("click", () => {
    sessionStorage.removeItem("connectlyCurrentUser");
    window.location.href = "index.html";
});

// Global search
const globalSearch = document.getElementById("globalSearch");

if (globalSearch) {
    globalSearch.addEventListener("keydown", event => {
        if (event.key === "Enter" && globalSearch.value.trim()) {
            window.location.href =
                "explore.html?search=" +
                encodeURIComponent(globalSearch.value.trim());
        }
    });
}

// Initial setup
loadCreatorInfo();
