
// ==============================
// CONNECTLY PROFILE PAGE
// ==============================

const currentUser = JSON.parse(
    sessionStorage.getItem("connectlyCurrentUser")
);

let users = JSON.parse(localStorage.getItem("connectlyUsers")) || [];
let posts = JSON.parse(localStorage.getItem("connectlyPosts")) || [];
const FOLLOWING_KEY = "connectlyFollowing";

if (!currentUser) {
    window.location.href = "index.html";
}


// ==============================
// HTML SAFETY
// ==============================

function escapeHTML(value = "") {
    return String(value).replace(/[&<>"']/g, char => ({
        "&": "&amp;",
        "<": "&lt;",
        ">": "&gt;",
        '"': "&quot;",
        "'": "&#39;"
    })[char]);
}


// ==============================
// FIND PROFILE USER
// ==============================

const urlParams = new URLSearchParams(window.location.search);

const requestedUserId = urlParams.get("userId");

const isOwnProfile =
    Boolean(currentUser) && (!requestedUserId ||
    String(requestedUserId) === String(currentUser.id));

function getSavedUser() {

    if (!currentUser) return null;

    users = JSON.parse(
        localStorage.getItem("connectlyUsers") || "[]"
    );

    if (isOwnProfile) {
        return users.find(user =>
            String(user.id) === String(currentUser.id)
        ) || currentUser;
    }

    return users.find(user =>
        String(user.id) === String(requestedUserId)
    );

}

let profileUser = getSavedUser();

function getFollowing() {
    const savedFollowing = JSON.parse(
        localStorage.getItem(FOLLOWING_KEY) || "[]"
    );

    return Array.isArray(savedFollowing) ? savedFollowing : [];
}

function getProfileFollowingIds(userId, userRecord, storedUsers) {
    const ownFollowing = Array.isArray(userRecord?.following)
        ? userRecord.following
        : [];
    const followedByUser = storedUsers
        .filter(user => Array.isArray(user.followers) && user.followers.some(id =>
            String(id) === String(userId)
        ))
        .map(user => user.id);

    return [...new Map([...ownFollowing, ...followedByUser].map(id => [
        String(id), id
    ])).values()];
}

function isFollowingProfile() {
    const storedUsers = JSON.parse(
        localStorage.getItem("connectlyUsers") || "[]"
    );
    const savedCurrentUser = storedUsers.find(user =>
        String(user.id) === String(currentUser.id)
    );

    const targetFollowers = Array.isArray(profileUser.followers)
        ? profileUser.followers
        : [];
    const currentFollowing = getProfileFollowingIds(
        currentUser.id,
        savedCurrentUser,
        storedUsers
    );

    return currentFollowing.some(id =>
        String(id) === String(profileUser.id)
    ) || targetFollowers.some(id =>
        String(id) === String(currentUser.id)
    );
}

function toggleProfileFollow() {
    if (isOwnProfile || !profileUser ||
        String(profileUser.id) === String(currentUser.id)) return;

    users = JSON.parse(localStorage.getItem("connectlyUsers") || "[]");
    const targetUser = users.find(user =>
        String(user.id) === String(profileUser.id)
    );
    const savedCurrentUser = users.find(user =>
        String(user.id) === String(currentUser.id)
    );

    if (!targetUser || !savedCurrentUser) return;

    let followingList = getFollowing();
    const currentlyFollowing = isFollowingProfile();
    targetUser.followers = Array.isArray(targetUser.followers)
        ? targetUser.followers
        : [];
    savedCurrentUser.following = Array.isArray(savedCurrentUser.following)
        ? savedCurrentUser.following
        : [];

    if (currentlyFollowing) {
        followingList = followingList.filter(id =>
            String(id) !== String(targetUser.id)
        );
        targetUser.followers = targetUser.followers.filter(id =>
            String(id) !== String(savedCurrentUser.id)
        );
        savedCurrentUser.following = savedCurrentUser.following.filter(id =>
            String(id) !== String(targetUser.id)
        );
    } else {
        if (!followingList.some(id => String(id) === String(targetUser.id))) {
            followingList.push(targetUser.id);
        }
        if (!targetUser.followers.some(id => String(id) === String(savedCurrentUser.id))) {
            targetUser.followers.push(savedCurrentUser.id);
        }
        if (!savedCurrentUser.following.some(id => String(id) === String(targetUser.id))) {
            savedCurrentUser.following.push(targetUser.id);
        }

        window.createConnectlyNotification?.({
            recipientId: targetUser.id,
            type: "follow"
        });
    }

    localStorage.setItem(FOLLOWING_KEY, JSON.stringify(followingList));
    localStorage.setItem("connectlyUsers", JSON.stringify(users));
    profileUser = targetUser;

    renderProfile();
}


// User does not exist
if (currentUser && !profileUser) {
    alert("This user profile could not be found.");
    window.location.href = "home.html";
}


// ==============================
// ADD MESSAGE BUTTON
// ==============================

function setupProfileActions() {

    const profileActions = document.querySelector(".profile-actions");

    const editButton = document.getElementById("editProfileBtn");

    if (!profileActions) return;

    if (isOwnProfile) {

        if (editButton) {
            editButton.hidden = false;
        }

        return;
    }

    // Hide Edit Profile on other people's profiles
    if (editButton) {
        editButton.hidden = true;
    }

    // Create Message button
    let messageButton = document.getElementById("messageProfileBtn");

    if (!messageButton) {

        messageButton = document.createElement("button");

        messageButton.id = "messageProfileBtn";
        messageButton.className = "edit-profile-btn";
        messageButton.type = "button";
        messageButton.textContent = "✉ Message";

        profileActions.appendChild(messageButton);

    }

    messageButton.onclick = () => {
        window.location.href =
            "messages.html?userId=" +
            encodeURIComponent(profileUser.id);
    };

    let followButton = document.getElementById("followProfileBtn");

    if (!followButton) {
        followButton = document.createElement("button");
        followButton.id = "followProfileBtn";
        followButton.className = "edit-profile-btn";
        followButton.type = "button";
        profileActions.appendChild(followButton);
    }

    followButton.textContent = isFollowingProfile() ? "Following" : "Follow";
    followButton.onclick = toggleProfileFollow;

}


// ==============================
// DISPLAY PROFILE
// ==============================

function renderProfile() {

    profileUser = getSavedUser();

    if (!profileUser) return;

    const createPostLink = document.querySelector('.nav-actions a[href="create-post.html"]');
    const newPostLink = document.querySelector(".profile-section-heading .new-post-link");
    const emptyCreatePostLink = document.querySelector("#emptyPosts a");
    const postsHeading = document.querySelector(".profile-section-heading h2");
    const postsDescription = document.querySelector(".profile-section-heading p");

    [createPostLink, newPostLink, emptyCreatePostLink].forEach(link => {
        if (link) link.hidden = !isOwnProfile;
    });

    if (postsHeading) {
        postsHeading.textContent = isOwnProfile ? "Your Posts" : `${profileUser.fullName || "User"}'s Posts`;
    }

    if (postsDescription) {
        postsDescription.textContent = isOwnProfile
            ? "Your latest moments and updates"
            : "Latest moments and updates";
    }

    const emptyPostsHeading = document.querySelector("#emptyPosts h3");
    const emptyPostsDescription = document.querySelector("#emptyPosts p");

    if (!isOwnProfile && emptyPostsHeading) {
        emptyPostsHeading.textContent = "No posts yet";
    }

    if (!isOwnProfile && emptyPostsDescription) {
        emptyPostsDescription.textContent = "This user hasn't shared any posts yet.";
    }

    const name = profileUser.fullName || "Connectly User";
    const username = profileUser.username || "user";
    const bio = profileUser.bio || "Welcome to my Connectly profile!";

    document.getElementById("profileName").textContent = name;

    document.getElementById("profileUsername").textContent =
        "@" + username;

    document.getElementById("profileBio").textContent = bio;


    // Profile picture
    const avatar = document.getElementById("profileAvatar");

    if (profileUser.profileImage) {

        avatar.innerHTML = `
            <img
                src="${escapeHTML(profileUser.profileImage)}"
                alt="Profile picture"
            >
        `;

    } else {

        avatar.textContent = name.charAt(0).toUpperCase();

    }


    // Find user's posts
    const userPosts = posts.filter(post => {
        if (post.userId !== undefined && post.userId !== null) {
            return String(post.userId) === String(profileUser.id);
        }

        if (post.username) {
            return post.username.toLowerCase() === username.toLowerCase();
        }

        return post.author &&
            post.author.toLowerCase() === name.toLowerCase();
    });


    document.getElementById("postCount").textContent =
        userPosts.length;


    // Followers
    const followers = Array.isArray(profileUser.followers)
        ? profileUser.followers.length
        : Number(profileUser.followers) || 0;

    document.getElementById("followerCount").textContent =
        followers;


    // Following
    const allUsers = JSON.parse(localStorage.getItem("connectlyUsers") || "[]");
    const followingCount = getProfileFollowingIds(
        profileUser.id,
        profileUser,
        allUsers
    ).length;

    document.getElementById("followingCount").textContent =
        followingCount;


    renderUserPosts(userPosts);

    setupProfileActions();
    window.refreshFollowLists?.();

}


// ==============================
// RENDER USER POSTS
// ==============================

function renderUserPosts(userPosts) {

    const postsContainer = document.getElementById("profilePosts");

    const emptyState = document.getElementById("emptyPosts");

    if (userPosts.length === 0) {

        postsContainer.innerHTML = "";

        emptyState.hidden = false;

        return;

    }

    emptyState.hidden = true;

    postsContainer.innerHTML = userPosts.slice().reverse().map(post => {

        const caption = escapeHTML(post.caption || "");

        const image = post.image

            ? `
                <img
                    class="profile-post-image"
                    src="${escapeHTML(post.image)}"
                    alt="Post image"
                >
            `

            : `
                <div class="profile-post-placeholder">✦</div>
            `;


        let date = "";

        if (post.createdAt) {

            const parsedDate = new Date(post.createdAt);

            if (!Number.isNaN(parsedDate.getTime())) {
                date = parsedDate.toLocaleDateString();
            }

        }


        return `

            <article class="profile-post-card">

                ${image}

                <div class="profile-post-content">

                    <p>${caption}</p>

                    <div class="profile-post-meta">

                        <span>♥ ${Number(post.likes) || 0} likes</span>

                        <span>${escapeHTML(date)}</span>

                    </div>

                </div>

            </article>

        `;

    }).join("");

}


// ==============================
// EDIT PROFILE MODAL
// ==============================

const editModal = document.getElementById("editModal");

const editProfileBtn = document.getElementById("editProfileBtn");


if (isOwnProfile && editProfileBtn) {

    editProfileBtn.addEventListener("click", () => {

        profileUser = getSavedUser();

        document.getElementById("editFullName").value =
            profileUser.fullName || "";

        document.getElementById("editUsername").value =
            profileUser.username || "";

        document.getElementById("editBio").value =
            profileUser.bio || "";

        editModal.hidden = false;

    });

}


// Close modal
function closeEditModal() {

    if (editModal) {
        editModal.hidden = true;
    }

}


document.getElementById("closeModalBtn").addEventListener(
    "click",
    closeEditModal
);

document.getElementById("cancelEditBtn").addEventListener(
    "click",
    closeEditModal
);


editModal.addEventListener("click", event => {

    if (event.target === editModal) {
        closeEditModal();
    }

});


// ==============================
// SAVE PROFILE CHANGES
// ==============================

document.getElementById("editProfileForm").addEventListener(
    "submit",
    event => {

        event.preventDefault();

        if (!isOwnProfile) return;

        const fullName = document.getElementById("editFullName")
            .value.trim();

        const username = document.getElementById("editUsername")
            .value.trim().replace(/^@/, "");

        const bio = document.getElementById("editBio")
            .value.trim();


        if (!fullName || !username) {

            alert("Please enter your name and username.");

            return;

        }


        // Check username availability
        const usernameTaken = users.some(user =>

            String(user.id) !== String(profileUser.id) &&

            (user.username || "").toLowerCase() ===
            username.toLowerCase()

        );


        if (usernameTaken) {

            alert("This username is already taken. Please choose another one.");

            return;

        }


        const oldUsername = profileUser.username;
        const oldName = profileUser.fullName;


        const updatedUser = {

            ...profileUser,

            fullName,
            username,
            bio

        };


        // Update users
        users = users.map(user =>

            String(user.id) === String(updatedUser.id)
                ? updatedUser
                : user

        );


        localStorage.setItem(
            "connectlyUsers",
            JSON.stringify(users)
        );


        // Update this tab's session without storing shared login state.
        sessionStorage.setItem(
            "connectlyCurrentUser",
            JSON.stringify({
                id: updatedUser.id,
                fullName: updatedUser.fullName,
                username: updatedUser.username,
                email: updatedUser.email
            })
        );


        // Update existing posts
        posts = posts.map(post => {

            const belongsToUser =

                (post.username &&
                    post.username.toLowerCase() ===
                    (oldUsername || "").toLowerCase()) ||

                (post.author &&
                    post.author.toLowerCase() ===
                    (oldName || "").toLowerCase());


            if (belongsToUser) {

                return {

                    ...post,

                    author: fullName,

                    username: username

                };

            }

            return post;

        });


        localStorage.setItem(
            "connectlyPosts",
            JSON.stringify(posts)
        );


        closeEditModal();

        renderProfile();

        alert("Your profile has been updated!");

    }

);


// ==============================
// LOGOUT
// ==============================

document.getElementById("logoutBtn").addEventListener("click", () => {

    sessionStorage.removeItem("connectlyCurrentUser");

    window.location.href = "index.html";

});


// ==============================
// GLOBAL SEARCH
// ==============================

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


// ==============================
// INITIALIZE
// ==============================

renderProfile();
