// Shared Followers and Following lists for profile and home pages.
(() => {
    const SESSION_KEY = "connectlyCurrentUser";
    const USERS_KEY = "connectlyUsers";
    const FOLLOWING_KEY = "connectlyFollowing";
    const currentUser = JSON.parse(sessionStorage.getItem(SESSION_KEY) || "null");

    if (!currentUser) return;

    const overlay = document.createElement("div");
    overlay.id = "followListModal";
    overlay.className = "follow-list-overlay";
    overlay.hidden = true;
    overlay.innerHTML = `
        <section class="follow-list-dialog" role="dialog" aria-modal="true" aria-labelledby="followListTitle" tabindex="-1">
            <div class="follow-list-heading">
                <h2 id="followListTitle"></h2>
                <button class="follow-list-close" type="button" aria-label="Close">×</button>
            </div>
            <div class="follow-list-content" id="followListContent"></div>
        </section>
    `;
    document.body.appendChild(overlay);

    const dialog = overlay.querySelector(".follow-list-dialog");
    const title = overlay.querySelector("#followListTitle");
    const content = overlay.querySelector("#followListContent");
    let activeList = null;
    let activeUserId = null;

    function escapeHTML(value = "") {
        return String(value).replace(/[&<>"']/g, character => ({
            "&": "&amp;",
            "<": "&lt;",
            ">": "&gt;",
            '"': "&quot;",
            "'": "&#039;"
        })[character]);
    }

    function getUsers() {
        const storedUsers = JSON.parse(localStorage.getItem(USERS_KEY) || "[]");
        return Array.isArray(storedUsers) ? storedUsers : [];
    }

    function getProfileUserId() {
        if (window.location.pathname.endsWith("profile.html")) {
            return new URLSearchParams(window.location.search).get("userId") || currentUser.id;
        }

        return currentUser.id;
    }

    function getRelationshipIds(type, userId, users) {
        const selectedUser = users.find(user =>
            String(user.id) === String(userId)
        );
        if (!selectedUser) return [];

        const directIds = Array.isArray(selectedUser[type])
            ? selectedUser[type]
            : [];
        const reverseIds = users
            .filter(user => {
                const reverseList = type === "followers" ? user.following : user.followers;
                return Array.isArray(reverseList) && reverseList.some(id =>
                    String(id) === String(userId)
                );
            })
            .map(user => user.id);
        return [...new Map([...directIds, ...reverseIds]
            .filter(id => String(id) !== String(userId))
            .map(id => [String(id), id])).values()];
    }

    function getListUsers(type, userId, users = getUsers()) {
        const ids = getRelationshipIds(type, userId, users);
        return ids
            .map(id => users.find(user => String(user.id) === String(id)))
            .filter(Boolean);
    }

    function getCount(type, userId, users = getUsers()) {
        return getListUsers(type, userId, users).length;
    }

    function renderList() {
        if (!activeList || !activeUserId) return;

        const users = getUsers();
        const listUsers = getListUsers(activeList, activeUserId, users);
        title.textContent = activeList === "followers" ? "Followers" : "Following";

        if (listUsers.length === 0) {
            content.innerHTML = `<p class="follow-list-empty">${activeList === "followers" ? "No followers yet." : "Not following anyone yet."}</p>`;
            return;
        }

        content.innerHTML = listUsers.map(user => {
            const fullName = user.fullName || "Connectly User";
            const username = user.username || "user";
            const avatar = user.profileImage
                ? `<img src="${escapeHTML(user.profileImage)}" alt="">`
                : escapeHTML(fullName.charAt(0).toUpperCase());
            const profileUrl = `profile.html?userId=${encodeURIComponent(user.id)}`;

            return `
                <a class="follow-list-person" href="${escapeHTML(profileUrl)}">
                    <span class="follow-list-avatar">${avatar}</span>
                    <span class="follow-list-info">
                        <strong>${escapeHTML(fullName)}</strong>
                        <small>@${escapeHTML(username)}</small>
                    </span>
                </a>
            `;
        }).join("");
    }

    function closeList() {
        overlay.hidden = true;
        activeList = null;
        activeUserId = null;
    }

    function refreshFollowLists() {
        const users = getUsers();
        document.querySelectorAll("[data-follow-list]").forEach(button => {
            const userId = getProfileUserId();
            const count = getCount(button.dataset.followList, userId, users);
            const countElement = button.querySelector("strong");
            button.dataset.followUserId = userId;
            if (countElement) countElement.textContent = count;
        });

        if (!overlay.hidden) renderList();
    }

    document.querySelectorAll("[data-follow-list]").forEach(button => {
        button.addEventListener("click", () => {
            activeList = button.dataset.followList;
            activeUserId = button.dataset.followUserId || getProfileUserId();
            renderList();
            overlay.hidden = false;
            overlay.querySelector(".follow-list-close").focus();
        });
    });

    overlay.querySelector(".follow-list-close").addEventListener("click", closeList);
    overlay.addEventListener("click", event => {
        if (event.target === overlay) closeList();
    });
    document.addEventListener("keydown", event => {
        if (event.key === "Escape" && !overlay.hidden) closeList();
    });
    window.addEventListener("storage", event => {
        if (event.key === USERS_KEY || event.key === FOLLOWING_KEY) {
            refreshFollowLists();
        }
    });

    window.refreshFollowLists = refreshFollowLists;
    refreshFollowLists();
})();
