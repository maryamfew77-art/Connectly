
/* ==============================
   CONNECTLY HOME FEED
================================= */

const USERS_KEY = "connectlyUsers";
const SESSION_KEY = "connectlyCurrentUser";
const POSTS_KEY = "connectlyPosts";
const FOLLOWING_KEY = "connectlyFollowing";
const MESSAGES_KEY = "connectlyMessages";

// Check login
const currentUser = JSON.parse(
    sessionStorage.getItem(SESSION_KEY) || "null"
);

if (!currentUser) {
    window.location.href = "index.html";
}

// Safe HTML text
function escapeHTML(value = "") {
    return String(value).replace(/[&<>"']/g, character => ({
        "&": "&amp;",
        "<": "&lt;",
        ">": "&gt;",
        '"': "&quot;",
        "'": "&#039;"
    })[character]);
}

// Get registered users
function getUsers() {
    return JSON.parse(localStorage.getItem(USERS_KEY) || "[]");
}

// Get following list
function getFollowing() {
    return JSON.parse(localStorage.getItem(FOLLOWING_KEY) || "[]");
}

function saveFollowing(list) {
    localStorage.setItem(FOLLOWING_KEY, JSON.stringify(list));
}


// ==============================
// SAMPLE POSTS
// ==============================

const samplePosts = [
    {
        id: "sample-1",
        author: "Maya Chen",
        username: "mayachen",
        avatar: "https://images.unsplash.com/photo-1534528741775-53994a69daeb?w=100&h=100&fit=crop",
        caption: "A slow morning, good coffee, and a little time for myself. Sometimes that's all you need. ☕",
        image: "https://images.unsplash.com/photo-1442512595331-e89e73853f31?w=900&auto=format&fit=crop&q=85",
        likes: 48,
        likedBy: [],
        comments: [
            { author: "Alex", text: "This looks so peaceful!" },
            { author: "Sara", text: "Love this little corner ☕" }
        ],
        createdAt: "2 hours ago"
    },
    {
        id: "sample-2",
        author: "Alex Morgan",
        username: "alexmorgan",
        avatar: "https://images.unsplash.com/photo-1500648767791-00dcc994a43e?w=100&h=100&fit=crop",
        caption: "A reminder to keep learning, keep trying, and celebrate the small progress. Every step counts. ✨",
        image: "https://images.unsplash.com/photo-1498050108023-c5249f4df085?w=900&auto=format&fit=crop&q=85",
        likes: 32,
        likedBy: [],
        comments: [
            { author: "Maya Chen", text: "Absolutely! Small steps matter." }
        ],
        createdAt: "5 hours ago"
    },
    {
        id: "sample-3",
        author: "Sara Ahmed",
        username: "saraahmed",
        avatar: "https://images.unsplash.com/photo-1517841905240-472988babdf9?w=100&h=100&fit=crop",
        caption: "Found a beautiful place to spend the afternoon. Saving little moments like these. 🌸",
        image: "https://images.unsplash.com/photo-1470252649378-9c29740c9fa8?w=900&auto=format&fit=crop&q=85",
        likes: 76,
        likedBy: [],
        comments: [],
        createdAt: "1 day ago"
    }
];


// Initialize posts only once
function getPosts() {
    let posts = JSON.parse(localStorage.getItem(POSTS_KEY) || "null");

    if (!Array.isArray(posts)) {
        posts = samplePosts;
        localStorage.setItem(POSTS_KEY, JSON.stringify(posts));
    }

    return posts;
}

function savePosts(posts) {
    localStorage.setItem(POSTS_KEY, JSON.stringify(posts));
}


// ==============================
// CURRENT USER PROFILE
// ==============================

function loadCurrentUser() {
    if (!currentUser) return;

    const users = getUsers();

    const fullUser = users.find(user =>
        String(user.id) === String(currentUser.id)
    );

    const name = fullUser?.fullName || currentUser.fullName || "User";
    const username = fullUser?.username || currentUser.username || "user";

    const sidebarName = document.getElementById("sidebarName");
    const sidebarUsername = document.getElementById("sidebarUsername");
    const sidebarInitial = document.getElementById("sidebarInitial");
    const quickPostAvatar = document.getElementById("quickPostAvatar");
    const sidebarFollowers = document.getElementById("sidebarFollowers");
    const sidebarFollowing = document.getElementById("sidebarFollowing");

    if (sidebarName) sidebarName.textContent = name;

    if (sidebarUsername) {
        sidebarUsername.textContent = "@" + username;
    }

    const initial = name.charAt(0).toUpperCase();

    if (sidebarInitial) sidebarInitial.textContent = initial;

    if (quickPostAvatar) quickPostAvatar.textContent = initial;

    const following = getFollowing();

    if (sidebarFollowers) {
        sidebarFollowers.textContent = fullUser?.followers?.length || 0;
    }

    if (sidebarFollowing) {
        sidebarFollowing.textContent = following.length;
    }

    window.refreshFollowLists?.();
}


// ==============================
// RENDER POSTS
// ==============================

function renderPosts(posts = getPosts()) {

    const container = document.getElementById("postsContainer");

    if (!container) return;

    if (posts.length === 0) {
        container.innerHTML = `
            <div class="empty-feed">
                No posts found. Try another search.
            </div>
        `;
        return;
    }

    container.innerHTML = posts.map(post => {

        const liked = (post.likedBy || []).some(
            id => String(id) === String(currentUser.id)
        );

        const comments = post.comments || [];

        const avatar = post.avatar
            ? `<img src="${escapeHTML(post.avatar)}" alt="">`
            : escapeHTML((post.author || "U").charAt(0).toUpperCase());

        const image = post.image
            ? `<img class="post-image" src="${escapeHTML(post.image)}" alt="Post by ${escapeHTML(post.author)}" loading="lazy">`
            : "";

        return `
            <article class="post-card" data-post-id="${escapeHTML(post.id)}">

                <div class="post-header">

                    <div class="post-author">

                        <div class="post-author-avatar">
                            ${avatar}
                        </div>

                        <div>
                            <h3>${escapeHTML(post.author)}</h3>
                            <p>@${escapeHTML(post.username)} · ${escapeHTML(post.createdAt || "Just now")}</p>
                        </div>

                    </div>

                    <button class="post-menu-btn" type="button" aria-label="Post options">
                        ···
                    </button>

                </div>

                <p class="post-caption">${escapeHTML(post.caption)}</p>

                ${image}

                <div class="post-footer">

                    <div class="post-counts">
                        <span>♡ ${post.likes || 0} likes</span>
                        <span>${comments.length} comments</span>
                    </div>

                    <div class="post-buttons">

                        <button
                            class="post-action-btn like-btn ${liked ? "liked" : ""}"
                            data-action="like"
                            data-id="${escapeHTML(post.id)}"
                            type="button"
                        >
                            ${liked ? "♥ Liked" : "♡ Like"}
                        </button>

                        <button
                            class="post-action-btn"
                            data-action="comment"
                            data-id="${escapeHTML(post.id)}"
                            type="button"
                        >
                            ◯ Comment
                        </button>

                        <button
                            class="post-action-btn share-btn"
                            data-action="share"
                            data-id="${escapeHTML(post.id)}"
                            type="button"
                        >
                            ↗ Share
                        </button>

                    </div>

                </div>

                <div class="comments-area" id="comments-${escapeHTML(post.id)}">

                    <div class="comments-list">
                        ${comments.map(comment => `
                            <div class="comment-item">
                                <strong>${escapeHTML(comment.author)}</strong>
                                ${escapeHTML(comment.text)}
                            </div>
                        `).join("")}
                    </div>

                    <form class="comment-form" data-id="${escapeHTML(post.id)}">

                        <input
                            type="text"
                            name="comment"
                            placeholder="Write a comment..."
                            maxlength="300"
                            required
                        >

                        <button type="submit">Send</button>

                    </form>

                </div>

            </article>
        `;

    }).join("");

}


// ==============================
// SHARE POSTS WITH CONNECTLY USERS
// ==============================

let selectedSharePostId = null;


// Create share popup
function createShareModal() {

    if (document.getElementById("shareModal")) return;

    const style = document.createElement("style");

    style.textContent = `
        .share-modal-overlay {
            position: fixed;
            inset: 0;
            background: rgba(30, 20, 45, 0.55);
            display: flex;
            align-items: center;
            justify-content: center;
            z-index: 9999;
            padding: 20px;
        }

        .share-modal-overlay[hidden] {
            display: none !important;
        }

        .share-modal {
            background: white;
            width: 100%;
            max-width: 430px;
            border-radius: 18px;
            padding: 24px;
            max-height: 85vh;
            overflow-y: auto;
            box-shadow: 0 15px 50px rgba(0,0,0,0.2);
        }

        .share-modal-header {
            display: flex;
            justify-content: space-between;
            align-items: center;
            margin-bottom: 18px;
        }

        .share-modal-header h2 {
            font-size: 21px;
            color: #28243A;
            margin: 0;
        }

        .share-close-btn {
            border: none;
            background: #f4edff;
            color: #7857e8;
            width: 34px;
            height: 34px;
            border-radius: 50%;
            cursor: pointer;
            font-size: 20px;
        }

        .share-search {
            width: 100%;
            padding: 12px 14px;
            border: 1px solid #e5def1;
            border-radius: 10px;
            outline: none;
            margin-bottom: 16px;
            box-sizing: border-box;
        }

        .share-user-list {
            display: flex;
            flex-direction: column;
            gap: 10px;
            max-height: 300px;
            overflow-y: auto;
        }

        .share-user {
            display: flex;
            align-items: center;
            gap: 12px;
            padding: 10px;
            border: 1px solid #eee8f6;
            border-radius: 12px;
            cursor: pointer;
        }

        .share-user:hover {
            background: #faf7ff;
        }

        .share-user input {
            accent-color: #7857e8;
            width: 17px;
            height: 17px;
        }

        .share-user-avatar {
            width: 42px;
            height: 42px;
            border-radius: 50%;
            background: linear-gradient(120deg, #7857e8, #e65aae);
            color: white;
            display: flex;
            align-items: center;
            justify-content: center;
            font-weight: 600;
            overflow: hidden;
            flex-shrink: 0;
        }

        .share-user-avatar img {
            width: 100%;
            height: 100%;
            object-fit: cover;
        }

        .share-user-info {
            flex: 1;
        }

        .share-user-info strong {
            display: block;
            color: #28243A;
            font-size: 14px;
        }

        .share-user-info small {
            color: #777184;
        }

        .share-send-btn {
            width: 100%;
            border: none;
            border-radius: 10px;
            padding: 13px;
            margin-top: 18px;
            color: white;
            background: linear-gradient(120deg, #7857e8, #e65aae);
            font-weight: 600;
            cursor: pointer;
        }

        .share-send-btn:disabled {
            opacity: 0.5;
            cursor: not-allowed;
        }

        .share-no-users {
            text-align: center;
            color: #777184;
            padding: 25px 10px;
        }
    `;

    document.head.appendChild(style);

    const modal = document.createElement("div");

    modal.id = "shareModal";
    modal.className = "share-modal-overlay";
    modal.hidden = true;

    modal.innerHTML = `
        <div class="share-modal">

            <div class="share-modal-header">
                <h2>Share with friends</h2>

                <button type="button" class="share-close-btn">
                    ×
                </button>
            </div>

            <input
                type="text"
                class="share-search"
                placeholder="Search people..."
            >

            <form id="shareForm">

                <div class="share-user-list" id="shareUserList"></div>

                <button
                    type="submit"
                    class="share-send-btn"
                    id="shareSendBtn"
                    disabled
                >
                    Send
                </button>

            </form>

        </div>
    `;

    document.body.appendChild(modal);

    // Close popup
    modal.querySelector(".share-close-btn").addEventListener("click", () => {
        modal.hidden = true;
    });

    // Close when clicking outside
    modal.addEventListener("click", event => {
        if (event.target === modal) {
            modal.hidden = true;
        }
    });

    // Search users
    modal.querySelector(".share-search").addEventListener("input", function() {
        renderShareUsers(this.value);
    });

    // Enable Send button when users are selected
    modal.addEventListener("change", event => {

        if (event.target.matches('input[name="shareUser"]')) {

            const selected = modal.querySelectorAll(
                'input[name="shareUser"]:checked'
            );

            modal.querySelector("#shareSendBtn").disabled =
                selected.length === 0;
        }
    });

    // Send post
    modal.querySelector("#shareForm").addEventListener("submit", function(event) {

        event.preventDefault();

        const selectedUsers = [
            ...modal.querySelectorAll('input[name="shareUser"]:checked')
        ].map(input => input.value);

        if (selectedUsers.length === 0) return;

        sendPostToUsers(selectedUsers);

        modal.hidden = true;

        alert("Post shared successfully!");

    });

}


// Display registered users
function renderShareUsers(search = "") {

    const userList = document.getElementById("shareUserList");

    if (!userList) return;

    const users = getUsers().filter(user =>
        String(user.id) !== String(currentUser.id)
    );

    const filteredUsers = users.filter(user => {

        const name = (user.fullName || "").toLowerCase();
        const username = (user.username || "").toLowerCase();

        return (
            name.includes(search.toLowerCase()) ||
            username.includes(search.toLowerCase())
        );

    });

    if (filteredUsers.length === 0) {

        userList.innerHTML = `
            <p class="share-no-users">
                No other registered users found.
            </p>
        `;

        document.getElementById("shareSendBtn").disabled = true;

        return;
    }

    userList.innerHTML = filteredUsers.map(user => {

        const avatar = user.profileImage
            ? `<img src="${escapeHTML(user.profileImage)}" alt="">`
            : escapeHTML((user.fullName || "U").charAt(0).toUpperCase());

        return `
            <label class="share-user">

                <div class="share-user-avatar">
                    ${avatar}
                </div>

                <div class="share-user-info">
                    <strong>${escapeHTML(user.fullName || "Connectly User")}</strong>
                    <small>@${escapeHTML(user.username || "user")}</small>
                </div>

                <input
                    type="checkbox"
                    name="shareUser"
                    value="${escapeHTML(user.id)}"
                >

            </label>
        `;

    }).join("");

    document.getElementById("shareSendBtn").disabled = true;

}


// Open share popup
function sharePost(postId) {

    const post = getPosts().find(item =>
        String(item.id) === String(postId)
    );

    if (!post) {
        alert("Post not found.");
        return;
    }

    selectedSharePostId = postId;

    createShareModal();

    const modal = document.getElementById("shareModal");

    modal.querySelector(".share-search").value = "";

    renderShareUsers();

    modal.hidden = false;

}


// Send selected post to users
function sendPostToUsers(userIds) {

    const post = getPosts().find(item =>
        String(item.id) === String(selectedSharePostId)
    );

    if (!post) return;

    const messages = JSON.parse(
        localStorage.getItem(MESSAGES_KEY) || "[]"
    );

    userIds.forEach(userId => {

        messages.push({

            id: "share-" + Date.now() + "-" +
                Math.random().toString(36).slice(2, 8),

            type: "post",

            senderId: currentUser.id,
            recipientId: userId,

            postId: post.id,

            postAuthor: post.author || "Connectly User",
            postUsername: post.username || "user",
            postCaption: post.caption || "",
            postImage: post.image || "",

            createdAt: new Date().toISOString(),

            read: false

        });

        window.createConnectlyNotification?.({
            recipientId: userId,
            type: "sharedPost"
        });

    });

    localStorage.setItem(
        MESSAGES_KEY,
        JSON.stringify(messages)
    );

}


// ==============================
// LIKE, COMMENT AND SHARE ACTIONS
// ==============================

const postsContainer = document.getElementById("postsContainer");

postsContainer?.addEventListener("click", function(event) {

    const button = event.target.closest("[data-action]");

    if (!button) return;

    const action = button.dataset.action;
    const postId = button.dataset.id;

    const posts = getPosts();
    const post = posts.find(item => String(item.id) === String(postId));

    if (!post) return;

    if (action === "like") {

        post.likedBy = post.likedBy || [];

        const alreadyLiked = post.likedBy.some(
            id => String(id) === String(currentUser.id)
        );

        if (alreadyLiked) {
            post.likedBy = post.likedBy.filter(
                id => String(id) !== String(currentUser.id)
            );

            post.likes = Math.max(0, (post.likes || 0) - 1);

        } else {

            post.likedBy.push(currentUser.id);
            post.likes = (post.likes || 0) + 1;

            window.notifyConnectlyPostOwner?.(post, "like");

        }

        savePosts(posts);
        renderPosts();

    }

    if (action === "comment") {

        const commentsArea = document.getElementById(`comments-${postId}`);

        commentsArea?.classList.toggle("open");

    }

    if (action === "share") {

        sharePost(postId);

    }

});


// ==============================
// SUBMIT COMMENTS
// ==============================

postsContainer?.addEventListener("submit", function(event) {

    if (!event.target.matches(".comment-form")) return;

    event.preventDefault();

    const postId = event.target.dataset.id;

    const input = event.target.querySelector('input[name="comment"]');

    const commentText = input.value.trim();

    if (!commentText) return;

    const posts = getPosts();

    const post = posts.find(item =>
        String(item.id) === String(postId)
    );

    if (!post) return;

    post.comments = post.comments || [];

    const users = getUsers();

    const fullUser = users.find(user =>
        String(user.id) === String(currentUser.id)
    );

    post.comments.push({
        author: fullUser?.fullName || currentUser.fullName || "User",
        text: commentText
    });

    window.notifyConnectlyPostOwner?.(post, "comment");

    savePosts(posts);

    renderPosts();

    document.getElementById(`comments-${postId}`)?.classList.add("open");

});


// ==============================
// SUGGESTED PEOPLE
// ==============================

const suggestions = [
    {
        id: "suggestion-1",
        name: "Emma Wilson",
        username: "emmawilson",
        description: "Photography lover",
        initial: "E"
    },
    {
        id: "suggestion-2",
        name: "Daniel Lee",
        username: "daniellee",
        description: "Developer & designer",
        initial: "D"
    },
    {
        id: "suggestion-3",
        name: "Ayesha Khan",
        username: "ayeshak",
        description: "Art and lifestyle",
        initial: "A"
    }
];

function renderSuggestions() {

    const container = document.getElementById("suggestionsContainer");

    if (!container) return;

    const following = getFollowing();
    const users = getUsers();
    const signedInUser = users.find(user =>
        String(user.id) === String(currentUser.id)
    );

    container.innerHTML = suggestions.map(person => {

        const linkedUser = users.find(user =>
            user.id !== undefined && user.id !== null &&
            (user.username || "").toLowerCase() === person.username.toLowerCase()
        );
        const profileUrl = linkedUser
            ? `profile.html?userId=${encodeURIComponent(linkedUser.id)}`
            : null;
        const suggestedId = linkedUser?.id ?? person.id;
        const isSelf = linkedUser &&
            String(linkedUser.id) === String(currentUser.id);
        const isFollowing = linkedUser
            ? (Array.isArray(signedInUser?.following) && signedInUser.following.some(id =>
                String(id) === String(linkedUser.id)
            )) || (Array.isArray(linkedUser.followers) && linkedUser.followers.some(id =>
                String(id) === String(currentUser.id)
            ))
            : following.some(id => String(id) === String(suggestedId));
        const name = linkedUser?.fullName || person.name;
        const avatarMarkup = profileUrl
            ? `<a class="suggestion-avatar suggestion-profile-link" href="${escapeHTML(profileUrl)}" aria-label="View ${escapeHTML(name)}'s profile">${person.initial}</a>`
            : `<div class="suggestion-avatar">${person.initial}</div>`;
        const infoMarkup = profileUrl
            ? `<a class="suggestion-info suggestion-profile-link" href="${escapeHTML(profileUrl)}"><h4>${escapeHTML(name)}</h4><p>${escapeHTML(person.description)}</p></a>`
            : `<div class="suggestion-info"><h4>${escapeHTML(name)}</h4><p>${escapeHTML(person.description)}</p></div>`;

        return `
            <div class="suggestion-user">

                ${avatarMarkup}

                ${infoMarkup}

                <button
                    class="follow-btn ${isFollowing ? "following" : ""}"
                    data-follow-id="${escapeHTML(suggestedId)}"
                    ${linkedUser ? `data-profile-user-id="${escapeHTML(linkedUser.id)}"` : ""}
                    ${isSelf ? "disabled" : ""}
                    type="button"
                >
                    ${isFollowing ? "Following" : "Follow"}
                </button>

            </div>
        `;

    }).join("");

}


// Follow/unfollow
document.getElementById("suggestionsContainer")?.addEventListener("click", function(event) {

    const button = event.target.closest("[data-follow-id]");

    if (!button) return;

    const personId = button.dataset.followId;
    const profileUserId = button.dataset.profileUserId;
    let following = getFollowing();

    if (profileUserId) {
        if (String(profileUserId) === String(currentUser.id)) return;

        const users = getUsers();
        const targetUser = users.find(user =>
            String(user.id) === String(profileUserId)
        );
        const signedInUser = users.find(user =>
            String(user.id) === String(currentUser.id)
        );

        if (!targetUser || !signedInUser) return;

        targetUser.followers = Array.isArray(targetUser.followers)
            ? targetUser.followers
            : [];
        signedInUser.following = Array.isArray(signedInUser.following)
            ? signedInUser.following
            : [];

        const isFollowing = signedInUser.following.some(id =>
            String(id) === String(targetUser.id)
        ) || targetUser.followers.some(id =>
            String(id) === String(signedInUser.id)
        );

        if (isFollowing) {
            targetUser.followers = targetUser.followers.filter(id =>
                String(id) !== String(signedInUser.id)
            );
            signedInUser.following = signedInUser.following.filter(id =>
                String(id) !== String(targetUser.id)
            );
            following = following.filter(id =>
                String(id) !== String(targetUser.id)
            );
        } else {
            if (!targetUser.followers.some(id => String(id) === String(signedInUser.id))) {
                targetUser.followers.push(signedInUser.id);
            }
            if (!signedInUser.following.some(id => String(id) === String(targetUser.id))) {
                signedInUser.following.push(targetUser.id);
            }
            if (!following.some(id => String(id) === String(targetUser.id))) {
                following.push(targetUser.id);
            }
            window.createConnectlyNotification?.({
                recipientId: targetUser.id,
                type: "follow"
            });
        }

        localStorage.setItem(USERS_KEY, JSON.stringify(users));
    } else if (following.some(id => String(id) === String(personId))) {
        following = following.filter(id => String(id) !== String(personId));
    } else {
        following.push(personId);
    }

    saveFollowing(following);

    renderSuggestions();
    loadCurrentUser();

});


// ==============================
// SEARCH POSTS
// ==============================

const globalSearch = document.getElementById("globalSearch");

globalSearch?.addEventListener("input", function() {

    const searchTerm = this.value.toLowerCase().trim();

    const filteredPosts = getPosts().filter(post => {

        return (
            (post.caption || "").toLowerCase().includes(searchTerm) ||
            (post.author || "").toLowerCase().includes(searchTerm) ||
            (post.username || "").toLowerCase().includes(searchTerm)
        );

    });

    renderPosts(filteredPosts);

});


// ==============================
// LOGOUT
// ==============================

document.getElementById("logoutBtn")?.addEventListener("click", function() {

    const confirmed = confirm("Are you sure you want to log out?");

    if (!confirmed) return;

    sessionStorage.removeItem(SESSION_KEY);

    window.location.href = "index.html";

});


// ==============================
// INITIALIZE PAGE
// ==============================

if (currentUser) {
    loadCurrentUser();
    renderPosts();
    renderSuggestions();

    const postId = new URLSearchParams(window.location.search).get("postId");
    if (postId) {
        const postCard = [...document.querySelectorAll(".post-card[data-post-id]")]
            .find(card => String(card.dataset.postId) === String(postId));
        postCard?.scrollIntoView({ behavior: "smooth", block: "center" });
    }
}
