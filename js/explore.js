
/* =================================
   CONNECTLY EXPLORE
================================= */

const USERS_KEY = "connectlyUsers";
const POSTS_KEY = "connectlyPosts";
const SESSION_KEY = "connectlyCurrentUser";
const FOLLOWING_KEY = "connectlyFollowing";

const currentUser = JSON.parse(
    sessionStorage.getItem(SESSION_KEY) || "null"
);

// Protect the page
if (!currentUser) {
    window.location.replace("index.html");
}

// Escape HTML
function escapeHTML(value = "") {
    return String(value).replace(/[&<>"']/g, character => ({
        "&": "&amp;",
        "<": "&lt;",
        ">": "&gt;",
        '"': "&quot;",
        "'": "&#039;"
    })[character]);
}

// Read data
function getUsers() {
    return JSON.parse(localStorage.getItem(USERS_KEY) || "[]");
}

function getPostAuthorUser(post) {
    const users = getUsers();

    if (post.userId !== undefined && post.userId !== null) {
        return users.find(user =>
            String(user.id) === String(post.userId)
        ) || null;
    }

    if (post.username) {
        const username = post.username.trim().toLowerCase();
        const matches = users.filter(user =>
            user.id !== undefined && user.id !== null &&
            (user.username || "").trim().toLowerCase() === username
        );

        return matches.length === 1 ? matches[0] : null;
    }

    if (post.author) {
        const author = post.author.trim().toLowerCase();
        const matches = users.filter(user =>
            user.id !== undefined && user.id !== null &&
            (user.fullName || "").trim().toLowerCase() === author
        );

        return matches.length === 1 ? matches[0] : null;
    }

    return null;
}

function getProfileUrl(user) {
    if (!user || user.id === undefined || user.id === null) return null;

    return `profile.html?userId=${encodeURIComponent(user.id)}`;
}

function getPosts() {
    return JSON.parse(localStorage.getItem(POSTS_KEY) || "[]");
}

function getFollowing() {
    return JSON.parse(localStorage.getItem(FOLLOWING_KEY) || "[]");
}

function savePosts(posts) {
    localStorage.setItem(POSTS_KEY, JSON.stringify(posts));
}

function saveFollowing(list) {
    localStorage.setItem(FOLLOWING_KEY, JSON.stringify(list));
}


// =================================
// SAMPLE EXPLORE POSTS
// =================================

function addExploreSamplePosts() {

    const posts = getPosts();

    const samplePosts = [

        // TECHNOLOGY
        {
            id: "explore-tech-1",
            author: "Ayesha Khan",
            username: "ayesha.codes",
            category: "technology",
            caption: "Learning web development one project at a time. Every small step makes a difference! 💻",
            image: "https://images.unsplash.com/photo-1498050108023-c5249f4df085?auto=format&fit=crop&w=900&q=80",
            likes: 24
        },
        {
            id: "explore-tech-2",
            author: "Hamza Ali",
            username: "hamza.tech",
            category: "technology",
            caption: "A little workspace inspiration for anyone learning programming. Keep building! 🚀",
            image: "https://images.unsplash.com/photo-1519389950473-47ba0277781c?auto=format&fit=crop&w=900&q=80",
            likes: 18
        },
        {
            id: "explore-tech-3",
            author: "Sara Ahmed",
            username: "sara.ai",
            category: "technology",
            caption: "Artificial Intelligence is changing how we learn, create and solve problems. What AI tool do you use most?",
            image: "https://images.unsplash.com/photo-1677442136019-21780ecad995?auto=format&fit=crop&w=900&q=80",
            likes: 35
        },
        {
            id: "explore-tech-4",
            author: "Usman Raza",
            username: "usman.dev",
            category: "technology",
            caption: "Debugging is part of the journey. Don't give up when your code doesn't work! 👨‍💻",
            image: "https://images.unsplash.com/photo-1518770660439-4636190af475?auto=format&fit=crop&w=900&q=80",
            likes: 12
        },

        // PHOTOGRAPHY
        {
            id: "explore-photo-1",
            author: "Mina Noor",
            username: "mina.frames",
            category: "photography",
            caption: "Golden hour always makes ordinary moments look magical. 🌅",
            image: "https://images.unsplash.com/photo-1470252649378-9c29740c9fa8?auto=format&fit=crop&w=900&q=80",
            likes: 42
        },
        {
            id: "explore-photo-2",
            author: "Zain Malik",
            username: "zain.captures",
            category: "photography",
            caption: "A quiet moment in nature. Sometimes the best pictures need no explanation.",
            image: "https://images.unsplash.com/photo-1470770841072-f978cf4d019e?auto=format&fit=crop&w=900&q=80",
            likes: 31
        },
        {
            id: "explore-photo-3",
            author: "Hira Fatima",
            username: "hira.clicks",
            category: "photography",
            caption: "Finding beauty in the little details around us. 📷",
            image: "https://images.unsplash.com/photo-1441974231531-c6227db76b6e?auto=format&fit=crop&w=900&q=80",
            likes: 27
        },
        {
            id: "explore-photo-4",
            author: "Daniyal Shah",
            username: "daniyal.visuals",
            category: "photography",
            caption: "City lights and late evening walks. A different perspective every time.",
            image: "https://images.unsplash.com/photo-1519608487953-e999c86e7455?auto=format&fit=crop&w=900&q=80",
            likes: 16
        },

        // ART & DESIGN
        {
            id: "explore-art-1",
            author: "Maham Iqbal",
            username: "maham.designs",
            category: "art",
            caption: "Playing with colors and shapes. Working on a new creative project! 🎨",
            image: "https://images.unsplash.com/photo-1541961017774-22349e4a1262?auto=format&fit=crop&w=900&q=80",
            likes: 29
        },
        {
            id: "explore-art-2",
            author: "Ali Hassan",
            username: "ali.creates",
            category: "art",
            caption: "Minimal design can still make a big impression. Less clutter, more meaning.",
            image: "https://images.unsplash.com/photo-1549490349-8643362247b5?auto=format&fit=crop&w=900&q=80",
            likes: 21
        },
        {
            id: "explore-art-3",
            author: "Noor Fatima",
            username: "noor.artwork",
            category: "art",
            caption: "A little color therapy for your feed. What do you think of this artwork?",
            image: "https://images.unsplash.com/photo-1513364776144-60967b0f800f?auto=format&fit=crop&w=900&q=80",
            likes: 38
        },
        {
            id: "explore-art-4",
            author: "Rayan Ahmed",
            username: "rayan.ui",
            category: "art",
            caption: "Exploring new ideas for a clean and creative user interface.",
            image: "https://images.unsplash.com/photo-1503602642458-232111445657?auto=format&fit=crop&w=900&q=80",
            likes: 19
        },

        // LIFESTYLE
        {
            id: "explore-life-1",
            author: "Anaya Malik",
            username: "anaya.days",
            category: "lifestyle",
            caption: "A peaceful morning, a fresh notebook and a list of new goals. ☕",
            image: "https://images.unsplash.com/photo-1497366754035-f200968a6e72?auto=format&fit=crop&w=900&q=80",
            likes: 33
        },
        {
            id: "explore-life-2",
            author: "Bilal Ahmed",
            username: "bilal.living",
            category: "lifestyle",
            caption: "Remember to take breaks. Productivity is also about looking after yourself.",
            image: "https://images.unsplash.com/photo-1499209974431-9dddcece7f88?auto=format&fit=crop&w=900&q=80",
            likes: 22
        },
        {
            id: "explore-life-3",
            author: "Eman Noor",
            username: "eman.journal",
            category: "lifestyle",
            caption: "Little moments, happy memories and enjoying the present. 🌸",
            image: "https://images.unsplash.com/photo-1441986300917-64674bd600d8?auto=format&fit=crop&w=900&q=80",
            likes: 26
        },
        {
            id: "explore-life-4",
            author: "Saad Khan",
            username: "saad.studies",
            category: "lifestyle",
            caption: "Study session completed! One chapter at a time, one goal at a time.",
            image: "https://images.unsplash.com/photo-1434030216411-0b793f4b4173?auto=format&fit=crop&w=900&q=80",
            likes: 17
        },

        // TRAVEL
        {
            id: "explore-travel-1",
            author: "Laiba Noor",
            username: "laiba.travels",
            category: "travel",
            caption: "Somewhere between the mountains and the clouds. I could stay here forever. 🏔️",
            image: "https://images.unsplash.com/photo-1464822759023-fed622ff2c3b?auto=format&fit=crop&w=900&q=80",
            likes: 51
        },
        {
            id: "explore-travel-2",
            author: "Ahmed Raza",
            username: "ahmed.explores",
            category: "travel",
            caption: "The ocean has a way of making everything feel peaceful. 🌊",
            image: "https://images.unsplash.com/photo-1507525428034-b723cf961d3e?auto=format&fit=crop&w=900&q=80",
            likes: 44
        },
        {
            id: "explore-travel-3",
            author: "Sana Ali",
            username: "sana.roams",
            category: "travel",
            caption: "New places, new memories and stories worth remembering.",
            image: "https://images.unsplash.com/photo-1500530855697-b586d89ba3ee?auto=format&fit=crop&w=900&q=80",
            likes: 28
        },
        {
            id: "explore-travel-4",
            author: "Omar Shah",
            username: "omar.adventures",
            category: "travel",
            caption: "A weekend escape into nature. Where should I explore next?",
            image: "https://images.unsplash.com/photo-1472396961693-142e6e269027?auto=format&fit=crop&w=900&q=80",
            likes: 36
        }
    ];

    const existingIds = posts.map(post => post.id);

    samplePosts.forEach(post => {
        if (!existingIds.includes(post.id)) {
            posts.push({
                ...post,
                avatar: "",
                likedBy: [],
                comments: [],
                createdAt: new Date().toISOString()
            });
        }
    });

    savePosts(posts);
}


// =================================
// PAGE STATE
// =================================

let activeCategory = "all";
let activeSearchType = "all";
let searchTerm = new URLSearchParams(window.location.search)
    .get("search")
    ?.toLowerCase()
    .trim() || "";

const exploreSearch = document.getElementById("exploreSearch");
const globalSearch = document.getElementById("globalSearch");
const peopleGrid = document.getElementById("peopleGrid");
const exploreGrid = document.getElementById("exploreGrid");
const peopleSection = document.getElementById("peopleSection");
const exploreEmpty = document.getElementById("exploreEmpty");

if (searchTerm) {
    exploreSearch.value = searchTerm;
    globalSearch.value = searchTerm;
}


// =================================
// POST CATEGORY DETECTION
// =================================

function getPostCategory(post) {

    if (post.category) {
        const category = String(post.category).toLowerCase();

        if (category.includes("technology")) return "technology";
        if (category.includes("photography")) return "photography";
        if (category.includes("art")) return "art";
        if (category.includes("lifestyle")) return "lifestyle";
        if (category.includes("travel")) return "travel";
    }

    const text = `${post.caption || ""} ${post.username || ""}`.toLowerCase();

    if (/code|coding|developer|programming|software|tech|computer|ai/.test(text)) {
        return "technology";
    }

    if (/photo|camera|picture|photograph/.test(text)) {
        return "photography";
    }

    if (/art|design|creative|drawing|illustration/.test(text)) {
        return "art";
    }

    if (/travel|trip|beach|mountain|destination|adventure/.test(text)) {
        return "travel";
    }

    return "lifestyle";
}


// =================================
// RENDER PEOPLE
// =================================

function renderPeople() {

    const users = getUsers().filter(user =>
        String(user.id) !== String(currentUser.id)
    );

    const following = getFollowing();

    const filteredUsers = users.filter(user => {

        const name = (user.fullName || "").toLowerCase();
        const username = (user.username || "").toLowerCase();

        return (
            name.includes(searchTerm) ||
            username.includes(searchTerm)
        );
    });

    if (activeSearchType === "posts") {
        peopleGrid.innerHTML = "";
        peopleSection.hidden = true;
        return;
    }

    peopleSection.hidden = false;

    if (filteredUsers.length === 0) {

        peopleGrid.innerHTML = `
            <p class="people-empty">
                No other registered members found.
            </p>
        `;

        return;
    }

    peopleGrid.innerHTML = filteredUsers.map(user => {

        const isFollowing = following.some(id =>
            String(id) === String(user.id)
        );

        const initial = escapeHTML(
            (user.fullName || "U").charAt(0).toUpperCase()
        );

        const avatar = user.profileImage
            ? `<img src="${escapeHTML(user.profileImage)}" alt="">`
            : initial;
        const rawProfileUrl = getProfileUrl(user);
        const profileUrl = rawProfileUrl ? escapeHTML(rawProfileUrl) : null;
        const profileName = escapeHTML(user.fullName || "Connectly Member");
        const avatarMarkup = profileUrl
            ? `<a class="person-avatar" href="${profileUrl}" aria-label="View ${profileName}'s profile">${avatar}</a>`
            : `<div class="person-avatar">${avatar}</div>`;
        const infoMarkup = profileUrl
            ? `<a class="person-info" href="${profileUrl}"><h3>${profileName}</h3><p>@${escapeHTML(user.username || "user")}</p></a>`
            : `<div class="person-info"><h3>${profileName}</h3><p>@${escapeHTML(user.username || "user")}</p></div>`;

        return `
            <article class="person-card">

                ${avatarMarkup}

                ${infoMarkup}

                <button
                    class="person-follow-btn ${isFollowing ? "following" : ""}"
                    data-user-id="${escapeHTML(user.id)}"
                    type="button"
                >
                    ${isFollowing ? "Following" : "Follow"}
                </button>

            </article>
        `;

    }).join("");
}


// =================================
// RENDER POSTS
// =================================

function renderExplorePosts() {

    let posts = getPosts();

    if (activeSearchType === "people") {
        exploreGrid.innerHTML = "";
        document.getElementById("postCount").textContent = "0 posts";
        updateEmptyState();
        return;
    }

    posts = posts.filter(post => {

        const caption = (post.caption || "").toLowerCase();
        const author = (post.author || "").toLowerCase();
        const username = (post.username || "").toLowerCase();

        const matchesSearch = (
            caption.includes(searchTerm) ||
            author.includes(searchTerm) ||
            username.includes(searchTerm)
        );

        const matchesCategory = (
            activeCategory === "all" ||
            getPostCategory(post) === activeCategory
        );

        return matchesSearch && matchesCategory;

    });

    // Show newest posts first
    posts.reverse();

    document.getElementById("postCount").textContent =
        `${posts.length} ${posts.length === 1 ? "post" : "posts"}`;

    if (posts.length === 0) {
        exploreGrid.innerHTML = "";
        updateEmptyState();
        return;
    }

    exploreGrid.innerHTML = posts.map(post => {

        const postAuthorUser = getPostAuthorUser(post);
        const rawProfileUrl = postAuthorUser
            ? getProfileUrl(postAuthorUser)
            : null;
        const profileUrl = rawProfileUrl ? escapeHTML(rawProfileUrl) : null;

        const avatar = post.avatar
            ? `<img src="${escapeHTML(post.avatar)}" alt="">`
            : escapeHTML((post.author || "U").charAt(0).toUpperCase());

        const avatarMarkup = profileUrl
            ? `<a class="mini-avatar" href="${profileUrl}" aria-label="View ${escapeHTML(postAuthorUser.fullName || postAuthorUser.username || "user")}'s profile">${avatar}</a>`
            : `<div class="mini-avatar">${avatar}</div>`;

        const authorName = escapeHTML(post.author || "Connectly Member");
        const authorUsername = escapeHTML(post.username || "user");
        const authorMarkup = profileUrl
            ? `<a href="${profileUrl}" aria-label="View ${escapeHTML(postAuthorUser.fullName || postAuthorUser.username || "user")}'s profile"><strong>${authorName}</strong><small>@${authorUsername}</small></a>`
            : `<strong>${authorName}</strong><small>@${authorUsername}</small>`;

        const image = post.image
            ? `<img class="explore-post-image" src="${escapeHTML(post.image)}" alt="Post by ${escapeHTML(post.author)}" loading="lazy">`
            : `<div class="explore-post-placeholder">✦</div>`;

        const likedBy = Array.isArray(post.likedBy) ? post.likedBy : [];

        const isLiked = likedBy.some(id =>
            String(id) === String(currentUser.id)
        );

        const comments = Array.isArray(post.comments) ? post.comments : [];

        const commentHTML = comments.map(comment => {

            if (typeof comment === "string") {
                return `
                    <div class="explore-comment">
                        ${escapeHTML(comment)}
                    </div>
                `;
            }

            return `
                <div class="explore-comment">
                    <strong>${escapeHTML(comment.author || comment.username || "User")}</strong>
                    <span>${escapeHTML(comment.text || "")}</span>
                </div>
            `;

        }).join("");

        return `
            <article class="explore-post-card" id="${escapeHTML(post.id)}">

                ${image}

                <div class="explore-post-content">

                    <div class="explore-post-author">

                        ${avatarMarkup}

                        <div>
                            ${authorMarkup}
                        </div>

                    </div>

                    <p class="explore-post-caption">
                        ${escapeHTML(post.caption || "")}
                    </p>

                    <div class="explore-post-meta">
                        <span>♡ ${Number(post.likes) || 0} likes</span>
                        <span>${comments.length} comments</span>
                    </div>

                    <div class="explore-post-actions">

                        <button
                            type="button"
                            class="explore-action-btn ${isLiked ? "liked" : ""}"
                            data-action="like"
                            data-post-id="${escapeHTML(post.id)}"
                        >
                            ${isLiked ? "♥ Liked" : "♡ Like"}
                        </button>

                        <button
                            type="button"
                            class="explore-action-btn"
                            data-action="focus-comment"
                            data-post-id="${escapeHTML(post.id)}"
                        >
                            ♧ Comment
                        </button>

                        <button
                            type="button"
                            class="explore-action-btn"
                            data-action="share"
                            data-post-id="${escapeHTML(post.id)}"
                        >
                            ↗ Share
                        </button>

                    </div>

                    <div class="explore-comments">

                        <div class="explore-comment-list">
                            ${commentHTML}
                        </div>

                        <form class="explore-comment-form" data-post-id="${escapeHTML(post.id)}">

                            <input
                                type="text"
                                name="comment"
                                placeholder="Write a comment..."
                                maxlength="300"
                                required
                            >

                            <button type="submit">Post</button>

                        </form>

                    </div>

                </div>

            </article>
        `;

    }).join("");

    updateEmptyState();
}


// =================================
// EMPTY STATE
// =================================

function updateEmptyState() {

    const hasPeople = !peopleSection.hidden &&
        peopleGrid.querySelector(".person-card");

    const hasPosts = exploreGrid.querySelector(".explore-post-card");

    exploreEmpty.hidden = Boolean(hasPeople || hasPosts);
}


// =================================
// FILTER EVERYTHING
// =================================

function updateExplore() {
    renderPeople();
    renderExplorePosts();
}


// =================================
// SEARCH
// =================================

exploreSearch.addEventListener("input", function() {

    searchTerm = this.value.toLowerCase().trim();
    globalSearch.value = this.value;

    updateExplore();

});

globalSearch.addEventListener("input", function() {

    searchTerm = this.value.toLowerCase().trim();
    exploreSearch.value = this.value;

    updateExplore();

});

document.getElementById("clearSearch").addEventListener("click", function() {

    searchTerm = "";

    exploreSearch.value = "";
    globalSearch.value = "";

    updateExplore();
    exploreSearch.focus();

});


// =================================
// SEARCH TABS
// =================================

document.querySelectorAll(".search-tab").forEach(button => {

    button.addEventListener("click", function() {

        document.querySelectorAll(".search-tab").forEach(tab => {
            tab.classList.remove("active");
        });

        this.classList.add("active");

        activeSearchType = this.dataset.searchType;

        updateExplore();

    });

});


// =================================
// CATEGORY FILTERS
// =================================

document.querySelectorAll(".category-btn").forEach(button => {

    button.addEventListener("click", function() {

        document.querySelectorAll(".category-btn").forEach(category => {
            category.classList.remove("active");
        });

        this.classList.add("active");

        activeCategory = this.dataset.category;

        activeSearchType = "all";

        document.querySelectorAll(".search-tab").forEach(tab => {
            tab.classList.toggle(
                "active",
                tab.dataset.searchType === "all"
            );
        });

        updateExplore();

    });

});


// =================================
// LIKE / UNLIKE POSTS
// =================================

exploreGrid.addEventListener("click", function(event) {

    const button = event.target.closest('[data-action="like"]');

    if (!button) return;

    const postId = button.dataset.postId;
    const posts = getPosts();

    const post = posts.find(item =>
        String(item.id) === String(postId)
    );

    if (!post) return;

    if (!Array.isArray(post.likedBy)) {
        post.likedBy = [];
    }

    const alreadyLiked = post.likedBy.some(id =>
        String(id) === String(currentUser.id)
    );

    if (alreadyLiked) {

        post.likedBy = post.likedBy.filter(id =>
            String(id) !== String(currentUser.id)
        );

        post.likes = Math.max(0, (Number(post.likes) || 0) - 1);

    } else {

        post.likedBy.push(currentUser.id);
        post.likes = (Number(post.likes) || 0) + 1;

        window.notifyConnectlyPostOwner?.(post, "like");

    }

    savePosts(posts);
    updateExplore();

});


// =================================
// ADD COMMENTS
// =================================

exploreGrid.addEventListener("submit", function(event) {

    const form = event.target.closest(".explore-comment-form");

    if (!form) return;

    event.preventDefault();

    const input = form.querySelector('input[name="comment"]');
    const commentText = input.value.trim();

    if (!commentText) return;

    const postId = form.dataset.postId;
    const posts = getPosts();

    const post = posts.find(item =>
        String(item.id) === String(postId)
    );

    if (!post) return;

    if (!Array.isArray(post.comments)) {
        post.comments = [];
    }

    post.comments.push({
        id: "comment-" + Date.now(),
        userId: currentUser.id,
        author: currentUser.fullName || currentUser.username || "Connectly User",
        username: currentUser.username || "user",
        text: commentText,
        createdAt: new Date().toISOString()
    });

    window.notifyConnectlyPostOwner?.(post, "comment");

    savePosts(posts);
    updateExplore();

});


// =================================
// COMMENT BUTTON
// =================================

exploreGrid.addEventListener("click", function(event) {

    const button = event.target.closest('[data-action="focus-comment"]');

    if (!button) return;

    const postCard = document.getElementById(button.dataset.postId);

    const input = postCard?.querySelector('input[name="comment"]');

    if (input) {
        input.focus();
    }

});



// =================================
// SHARE POSTS INSIDE CONNECTLY
// =================================

const MESSAGES_KEY = "connectlyMessages";

// Create the share popup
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
         /* Important: keep this OUTSIDE the rule above */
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


// Current post being shared
let selectedSharePostId = null;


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

    if (!post) return;

    selectedSharePostId = postId;

    createShareModal();

    const modal = document.getElementById("shareModal");

    modal.querySelector(".share-search").value = "";

    renderShareUsers();

    modal.hidden = false;

}


// Send selected post to users
function sendPostToUsers(userIds) {

    const posts = getPosts();

    const post = posts.find(item =>
        String(item.id) === String(selectedSharePostId)
    );

    if (!post) return;

    const messages = JSON.parse(
        localStorage.getItem(MESSAGES_KEY) || "[]"
    );

    userIds.forEach(userId => {

        messages.push({

            id: "share-" + Date.now() + "-" + Math.random()
                .toString(36).slice(2, 8),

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


// Share button click
exploreGrid.addEventListener("click", function(event) {

    const button = event.target.closest('[data-action="share"]');

    if (!button) return;

    sharePost(button.dataset.postId);

});



// =================================
// FOLLOW / UNFOLLOW
// =================================

peopleGrid.addEventListener("click", function(event) {

    const button = event.target.closest("[data-user-id]");

    if (!button) return;

    const userId = button.dataset.userId;

    let following = getFollowing();

    const users = getUsers();

    const targetUser = users.find(user =>
        String(user.id) === String(userId)
    );

    if (!targetUser) return;

    const isFollowing = following.some(id =>
        String(id) === String(userId)
    );

    if (isFollowing) {

        following = following.filter(id =>
            String(id) !== String(userId)
        );

        targetUser.followers = (targetUser.followers || []).filter(id =>
            String(id) !== String(currentUser.id)
        );

    } else {

        following.push(targetUser.id);

        targetUser.followers = targetUser.followers || [];

        if (!targetUser.followers.some(id =>
            String(id) === String(currentUser.id)
        )) {
            targetUser.followers.push(currentUser.id);
        }

        window.createConnectlyNotification?.({
            recipientId: targetUser.id,
            type: "follow"
        });

    }

    localStorage.setItem(USERS_KEY, JSON.stringify(users));
    saveFollowing(following);

    updateExplore();

});


// =================================
// LOGOUT
// =================================

document.getElementById("logoutBtn").addEventListener("click", function() {

    if (!confirm("Are you sure you want to log out?")) {
        return;
    }

    sessionStorage.removeItem(SESSION_KEY);

    window.location.href = "index.html";

});


// =================================
// INITIALIZE
// =================================

if (currentUser) {

    addExploreSamplePosts();
    updateExplore();

}
