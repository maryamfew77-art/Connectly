// Connectly notifications: shared storage, scoped to the signed-in recipient.
(() => {
    const NOTIFICATIONS_KEY = "connectlyNotifications";
    const USERS_KEY = "connectlyUsers";
    const session = JSON.parse(sessionStorage.getItem("connectlyCurrentUser") || "null");

    if (!session) return;

    function escapeHTML(value = "") {
        return String(value).replace(/[&<>"']/g, character => ({
            "&": "&amp;",
            "<": "&lt;",
            ">": "&gt;",
            '"': "&quot;",
            "'": "&#039;"
        })[character]);
    }

    function getNotifications() {
        const saved = JSON.parse(localStorage.getItem(NOTIFICATIONS_KEY) || "[]");
        return Array.isArray(saved) ? saved : [];
    }

    function getUsers() {
        const saved = JSON.parse(localStorage.getItem(USERS_KEY) || "[]");
        return Array.isArray(saved) ? saved : [];
    }

    function renderNotificationList() {
        const notifications = getNotifications()
            .filter(notification => String(notification.recipientId) === String(session.id))
            .sort((a, b) => new Date(b.createdAt) - new Date(a.createdAt));
        const unreadCount = notifications.filter(notification => !notification.read).length;
        const badge = wrapper.querySelector(".notifications-badge");
        const list = wrapper.querySelector(".notifications-list");
        const markAll = wrapper.querySelector(".notifications-mark-all");

        badge.textContent = unreadCount > 99 ? "99+" : unreadCount;
        badge.hidden = unreadCount === 0;
        bell.setAttribute("aria-label", unreadCount
            ? `Notifications, ${unreadCount} unread`
            : "Notifications");
        markAll.disabled = unreadCount === 0;

        if (notifications.length === 0) {
            list.innerHTML = '<p class="notifications-empty">You\u2019re all caught up.</p>';
            return;
        }

        const users = getUsers();
        list.innerHTML = notifications.map(notification => {
            const actor = users.find(user =>
                String(user.id) === String(notification.actorId)
            );
            const name = actor?.fullName || notification.actorName || "Connectly User";
            const avatar = actor?.profileImage
                ? `<img src="${escapeHTML(actor.profileImage)}" alt="">`
                : escapeHTML(name.charAt(0).toUpperCase());
            const action = {
                like: "liked your post.",
                comment: "commented on your post.",
                follow: "started following you.",
                message: "sent you a message.",
                sharedPost: "shared a post with you."
            }[notification.type] || "interacted with you.";
            const destination = notification.type === "follow"
                ? `profile.html?userId=${encodeURIComponent(notification.actorId)}`
                : notification.type === "message" || notification.type === "sharedPost"
                    ? `messages.html?userId=${encodeURIComponent(notification.actorId)}`
                    : `home.html?postId=${encodeURIComponent(notification.postId || "")}`;

            return `
                <a class="notification-item ${notification.read ? "" : "unread"}"
                    href="${escapeHTML(destination)}"
                    data-notification-id="${escapeHTML(notification.id)}">
                    <span class="notification-avatar">${avatar}</span>
                    <span class="notification-copy">
                        <span><strong>${escapeHTML(name)}</strong> ${action}</span>
                        <small>${escapeHTML(formatNotificationTime(notification.createdAt))}</small>
                    </span>
                    ${notification.read ? "" : '<span class="notification-unread-dot" aria-label="Unread"></span>'}
                </a>
            `;
        }).join("");
    }

    function formatNotificationTime(value) {
        const date = new Date(value);
        if (Number.isNaN(date.getTime())) return "";

        const elapsed = Math.max(0, Date.now() - date.getTime());
        const minutes = Math.floor(elapsed / 60000);
        if (minutes < 1) return "Just now";
        if (minutes < 60) return `${minutes}m ago`;
        const hours = Math.floor(minutes / 60);
        if (hours < 24) return `${hours}h ago`;
        const days = Math.floor(hours / 24);
        if (days < 7) return `${days}d ago`;
        return date.toLocaleDateString([], { month: "short", day: "numeric" });
    }

    function createNotification({ recipientId, type, postId = null }) {
        if (recipientId === undefined || recipientId === null ||
            String(recipientId) === String(session.id)) return;

        const users = getUsers();
        const actor = users.find(user => String(user.id) === String(session.id));
        const notifications = getNotifications();
        notifications.push({
            id: `notification-${Date.now()}-${Math.random().toString(36).slice(2, 9)}`,
            recipientId,
            actorId: session.id,
            actorName: actor?.fullName || session.fullName || session.username || "Connectly User",
            type,
            postId,
            createdAt: new Date().toISOString(),
            read: false
        });

        localStorage.setItem(NOTIFICATIONS_KEY, JSON.stringify(notifications));
        renderNotificationList();
    }

    function resolvePostOwner(post) {
        if (!post) return null;
        const users = getUsers();

        if (post.userId !== undefined && post.userId !== null) {
            return users.find(user => String(user.id) === String(post.userId)) || null;
        }

        if (post.username) {
            const username = post.username.trim().toLowerCase();
            const matches = users.filter(user =>
                (user.username || "").trim().toLowerCase() === username
            );
            if (matches.length === 1) return matches[0];
        }

        if (post.author) {
            const authorName = post.author.trim().toLowerCase();
            const matches = users.filter(user =>
                (user.fullName || "").trim().toLowerCase() === authorName
            );
            if (matches.length === 1) return matches[0];
        }

        return null;
    }

    function notifyPostOwner(post, type) {
        const owner = resolvePostOwner(post);
        if (owner) createNotification({ recipientId: owner.id, type, postId: post.id });
    }

    const wrapper = document.createElement("div");
    wrapper.className = "notifications-wrapper";
    wrapper.innerHTML = `
        <button class="notifications-bell" type="button" aria-label="Notifications" aria-expanded="false">
            <svg viewBox="0 0 24 24" aria-hidden="true" focusable="false">
                <path d="M18 8a6 6 0 0 0-12 0c0 7-3 7-3 9h18c0-2-3-2-3-9M10 21h4" />
            </svg>
            <span class="notifications-badge" hidden></span>
        </button>
        <section class="notifications-panel" hidden aria-label="Notifications">
            <div class="notifications-panel-heading">
                <h2>Notifications</h2>
                <button class="notifications-mark-all" type="button">Mark all read</button>
            </div>
            <div class="notifications-list"></div>
        </section>
    `;

    const bell = wrapper.querySelector(".notifications-bell");
    const panel = wrapper.querySelector(".notifications-panel");
    const destination = document.querySelector(".nav-user, .nav-actions, .inbox-top");

    if (!destination) return;
    if (destination.classList.contains("inbox-top")) wrapper.classList.add("notifications-inbox-placement");
    destination.appendChild(wrapper);

    window.createConnectlyNotification = createNotification;
    window.notifyConnectlyPostOwner = notifyPostOwner;
    window.refreshConnectlyNotifications = renderNotificationList;

    bell.addEventListener("click", event => {
        event.stopPropagation();
        panel.hidden = !panel.hidden;
        bell.setAttribute("aria-expanded", String(!panel.hidden));
    });

    wrapper.querySelector(".notifications-mark-all").addEventListener("click", () => {
        const notifications = getNotifications();
        notifications.forEach(notification => {
            if (String(notification.recipientId) === String(session.id)) {
                notification.read = true;
            }
        });
        localStorage.setItem(NOTIFICATIONS_KEY, JSON.stringify(notifications));
        renderNotificationList();
    });

    wrapper.querySelector(".notifications-list").addEventListener("click", event => {
        const notificationLink = event.target.closest("[data-notification-id]");
        if (!notificationLink) return;

        const notifications = getNotifications();
        const selected = notifications.find(notification =>
            String(notification.id) === String(notificationLink.dataset.notificationId) &&
            String(notification.recipientId) === String(session.id)
        );
        if (selected && !selected.read) {
            selected.read = true;
            localStorage.setItem(NOTIFICATIONS_KEY, JSON.stringify(notifications));
            renderNotificationList();
        }
    });

    document.addEventListener("click", event => {
        if (!wrapper.contains(event.target)) {
            panel.hidden = true;
            bell.setAttribute("aria-expanded", "false");
        }
    });

    document.addEventListener("keydown", event => {
        if (event.key === "Escape") {
            panel.hidden = true;
            bell.setAttribute("aria-expanded", "false");
        }
    });

    window.addEventListener("storage", event => {
        if (event.key === NOTIFICATIONS_KEY || event.key === USERS_KEY) {
            renderNotificationList();
        }
    });

    renderNotificationList();
})();
