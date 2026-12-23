
/* ==============================
   CONNECTLY MESSAGES & CHAT
================================= */

const MESSAGES_KEY = "connectlyMessages";
const USERS_KEY = "connectlyUsers";
const SESSION_KEY = "connectlyCurrentUser";
const currentUser = JSON.parse(
    sessionStorage.getItem(SESSION_KEY) || "null"
);

if (!currentUser) {
    window.location.href = "index.html";
}


// ==============================
// BASIC FUNCTIONS
// ==============================

function escapeHTML(value = "") {
    return String(value).replace(/[&<>"']/g, character => ({
        "&": "&amp;",
        "<": "&lt;",
        ">": "&gt;",
        '"': "&quot;",
        "'": "&#039;"
    })[character]);
}

function getMessages() {
    return JSON.parse(
        localStorage.getItem(MESSAGES_KEY) || "[]"
    );
}

function saveMessages(messages) {
    localStorage.setItem(
        MESSAGES_KEY,
        JSON.stringify(messages)
    );
}

function getUsers() {
    return JSON.parse(
        localStorage.getItem(USERS_KEY) || "[]"
    );
}

function getUser(userId) {
    return getUsers().find(user =>
        String(user.id) === String(userId)
    );
}

function getUserName(user) {
    return user?.fullName || "Connectly User";
}

function getAvatar(user) {
    const name = getUserName(user);

    return user?.profileImage
        ? `<img src="${escapeHTML(user.profileImage)}" alt="">`
        : escapeHTML(name.charAt(0).toUpperCase());
}

function formatDate(date) {
    if (!date) return "";

    const messageDate = new Date(date);

    if (isNaN(messageDate.getTime())) return "";

    return messageDate.toLocaleDateString([], {
        day: "numeric",
        month: "short"
    });
}

function formatTime(date) {
    if (!date) return "";

    const messageDate = new Date(date);

    if (isNaN(messageDate.getTime())) return "";

    return messageDate.toLocaleTimeString([], {
        hour: "2-digit",
        minute: "2-digit"
    });
}



function addChatStyles() {

    if (document.getElementById("connectlyChatStyles")) return;

    const style = document.createElement("style");

    style.id = "connectlyChatStyles";

    style.textContent = `

        .chat-toolbar {
            padding: 15px 20px;
            border-bottom: 1px solid #eee8f5;
        }

        .chat-toolbar select {
            width: 100%;
            padding: 12px;
            border: 1px solid #e5dcef;
            border-radius: 10px;
            background: white;
            color: #28243a;
            font-family: inherit;
        }

        .message-item {
            cursor: pointer;
            transition: background 0.2s;
        }

        .message-item:hover {
            background: #f8f3ff;
        }

        .chat-window {
            display: flex;
            flex-direction: column;
            height: 100%;
            min-height: 400px;
        }

        .chat-header {
            display: flex;
            align-items: center;
            gap: 12px;
            padding: 15px;
            border-bottom: 1px solid #eee8f5;
        }

        .chat-header-avatar {
            width: 42px;
            height: 42px;
            border-radius: 50%;
            background: #eee4ff;
            display: flex;
            align-items: center;
            justify-content: center;
            overflow: hidden;
            color: #7857e8;
            font-weight: 700;
            flex-shrink: 0;
        }

        .chat-header-avatar img {
            width: 100%;
            height: 100%;
            object-fit: cover;
        }

        .chat-header h3 {
            margin: 0;
            font-size: 16px;
        }

        .chat-header p {
            margin: 3px 0 0;
            color: #888;
            font-size: 12px;
        }

        .chat-back {
            border: none;
            background: transparent;
            color: #7857e8;
            font-size: 14px;
            cursor: pointer;
            margin-left: auto;
        }

        .chat-messages {
            flex: 1;
            padding: 20px;
            display: flex;
            flex-direction: column;
            gap: 12px;
            overflow-y: auto;
            min-height: 220px;
            max-height: 450px;
        }

        .chat-date {
            text-align: center;
            color: #999;
            font-size: 12px;
            margin: 8px 0;
        }

        .chat-bubble {
            max-width: 75%;
            padding: 11px 15px;
            border-radius: 16px;
            font-size: 14px;
            line-height: 1.5;
            overflow-wrap: anywhere;
        }

        .chat-bubble.sent {
            align-self: flex-end;
            background: linear-gradient(120deg, #7857e8, #e65aae);
            color: white;
            border-bottom-right-radius: 4px;
        }

        .chat-bubble.received {
            align-self: flex-start;
            background: #f2edfa;
            color: #28243a;
            border-bottom-left-radius: 4px;
        }

        .chat-bubble time {
            display: block;
            font-size: 10px;
            margin-top: 5px;
            opacity: 0.7;
            text-align: right;
        }

        .chat-shared-post {
            max-width: 75%;
            padding: 12px;
            border-radius: 12px;
            background: #f4edff;
            color: #28243a;
            font-size: 13px;
        }

        .chat-shared-post img {
            width: 100%;
            max-height: 220px;
            object-fit: cover;
            border-radius: 9px;
            margin-top: 8px;
        }

        .chat-composer {
            display: flex;
            gap: 10px;
            padding: 15px;
            border-top: 1px solid #eee8f5;
        }

        .chat-composer input {
            flex: 1;
            min-width: 0;
            padding: 12px 15px;
            border: 1px solid #e5dcef;
            border-radius: 25px;
            outline: none;
            font-family: inherit;
        }

        .chat-composer input:focus {
            border-color: #7857e8;
        }

        .chat-composer button {
            border: none;
            border-radius: 25px;
            padding: 0 22px;
            background: #7857e8;
            color: white;
            cursor: pointer;
            font-weight: 600;
        }

        .chat-composer button:hover {
            background: #6543d1;
        }

        .chat-empty {
            text-align: center;
            color: #999;
            padding: 40px 15px;
            margin: auto;
        }

        .new-chat-label {
            display: block;
            margin-bottom: 8px;
            font-size: 13px;
            font-weight: 600;
            color: #686477;
        }

        .message-preview {
            color: #777;
            font-size: 13px;
            margin-top: 5px;
        }

        @media(max-width: 600px) {
            .chat-bubble,
            .chat-shared-post {
                max-width: 88%;
            }

            .chat-messages {
                padding: 12px;
            }
        }

    `;

    document.head.appendChild(style);
}


// ==============================
// CONVERSATION HELPERS
// ==============================

function getOtherUser(message) {

    return String(message.senderId) === String(currentUser.id)
        ? message.recipientId
        : message.senderId;

}

function getConversationMessages(userId) {

    return getMessages()
        .filter(message =>
            (
                String(message.senderId) === String(currentUser.id) &&
                String(message.recipientId) === String(userId)
            ) ||
            (
                String(message.senderId) === String(userId) &&
                String(message.recipientId) === String(currentUser.id)
            )
        )
        .sort((a, b) =>
            new Date(a.createdAt) - new Date(b.createdAt)
        );

}

let activeChatUserId = null;

function markConversationRead(userId) {
    const messages = getMessages();
    let changed = false;

    messages.forEach(message => {
        if (
            String(message.senderId) === String(userId) &&
            String(message.recipientId) === String(currentUser.id) &&
            !message.read
        ) {
            message.read = true;
            changed = true;
        }
    });

    if (changed) saveMessages(messages);
}


// ==============================
// INBOX
// ==============================

function renderInbox(preserveChat = false) {

    const messageList = document.getElementById("messageList");
    const details = document.getElementById("messageDetails");

    if (!messageList || !details) return;

    if (!preserveChat) {
        activeChatUserId = null;
        details.classList.remove("open");
        details.innerHTML = "";
    }

    const messages = getMessages();

    // Group messages by conversation partner
    const conversations = new Map();

    messages.forEach(message => {

        const otherUserId = getOtherUser(message);

        if (!otherUserId ||
            String(otherUserId) === String(currentUser.id)) return;

        if (!conversations.has(String(otherUserId))) {
            conversations.set(String(otherUserId), []);
        }

        conversations.get(String(otherUserId)).push(message);

    });

    const sortedConversations = [...conversations.entries()]
        .map(([userId, conversationMessages]) => {

            conversationMessages.sort((a, b) =>
                new Date(b.createdAt) - new Date(a.createdAt)
            );

            return {
                userId,
                lastMessage: conversationMessages[0],
                unread: conversationMessages.filter(message =>
                    String(message.recipientId) === String(currentUser.id) &&
                    !message.read
                ).length
            };

        })
        .sort((a, b) =>
            new Date(b.lastMessage.createdAt) -
            new Date(a.lastMessage.createdAt)
        );

    const users = getUsers().filter(user =>
        String(user.id) !== String(currentUser.id)
    );

    const userOptions = users.map(user => `
        <option value="${escapeHTML(user.id)}">
            ${escapeHTML(getUserName(user))} (@${escapeHTML(user.username || "user")})
        </option>
    `).join("");

    messageList.innerHTML = `

        <div class="chat-toolbar">

            <label class="new-chat-label" for="newChatUser">
                Start a new conversation
            </label>

            <select id="newChatUser">
                <option value="">Choose a person...</option>
                ${userOptions}
            </select>

        </div>

        ${sortedConversations.length === 0 ? `

            <div class="empty-inbox">
                <div class="empty-icon">💬</div>
                <h3>No conversations yet</h3>
                <p>Choose someone above to start chatting!</p>
            </div>

        ` : sortedConversations.map(conversation => {

            const user = getUser(conversation.userId);

            if (!user) return "";

            const last = conversation.lastMessage;

            let preview = last.type === "post"
                ? "📷 Shared a post"
                : last.text || "Sent a message";

            return `

                <div
                    class="message-item"
                    data-chat-user="${escapeHTML(user.id)}"
                >

                    <div class="message-avatar">
                        ${getAvatar(user)}
                    </div>

                    <div class="message-info">

                        <h3>${escapeHTML(getUserName(user))}</h3>

                        <p class="message-preview">
                            ${escapeHTML(preview)}
                        </p>

                    </div>

                    <div class="message-time">
                        ${formatDate(last.createdAt)}
                    </div>

                    ${conversation.unread
                        ? '<div class="unread-dot"></div>'
                        : ''
                    }

                </div>

            `;

        }).join("")}

    `;

}


// ==============================
// OPEN CONVERSATION
// ==============================

function openChat(userId) {

    const otherUser = getUser(userId);

    if (!otherUser) {
        alert("User not found.");
        return;
    }

    const details = document.getElementById("messageDetails");

    if (!details) return;

    activeChatUserId = userId;
    markConversationRead(userId);

    details.innerHTML = `

        <div class="chat-window">

            <div class="chat-header">

                <div class="chat-header-avatar">
                    ${getAvatar(otherUser)}
                </div>

                <div>
                    <h3>${escapeHTML(getUserName(otherUser))}</h3>
                    <p>@${escapeHTML(otherUser.username || "user")}</p>
                </div>

                <button type="button" class="chat-back" id="backToInbox">
                    ← Inbox
                </button>

            </div>

            <div class="chat-messages" id="chatMessages">
            </div>

            <form class="chat-composer" id="chatForm">

                <input
                    type="text"
                    id="chatInput"
                    placeholder="Write a message..."
                    maxlength="2000"
                    autocomplete="off"
                    required
                >

                <button type="submit">
                    Send
                </button>

            </form>

        </div>

    `;

    details.classList.add("open");

    document.getElementById("backToInbox").addEventListener("click", () => {
        renderInbox();
    });

    renderChatMessages(userId);

    document.getElementById("chatForm").addEventListener("submit", function(event) {

        event.preventDefault();

        const input = document.getElementById("chatInput");

        const text = input.value.trim();

        if (!text) return;

        sendTextMessage(userId, text);

        input.value = "";

        input.focus();

    });

    renderInbox(true);

}


// ==============================
// RENDER CHAT MESSAGES
// ==============================

function renderChatMessages(userId) {

    const chatMessages = document.getElementById("chatMessages");

    if (!chatMessages) return;

    const messages = getConversationMessages(userId);

    if (messages.length === 0) {

        chatMessages.innerHTML = `
            <div class="chat-empty">
                <h3>Start a conversation 💜</h3>
                <p>Send your first message!</p>
            </div>
        `;

        return;
    }

    chatMessages.innerHTML = messages.map(message => {

        const isSent =
            String(message.senderId) === String(currentUser.id);

        // Shared post message
        if (message.type === "post") {

            return `

                <div class="chat-shared-post"
                    style="align-self:${isSent ? "flex-end" : "flex-start"}">

                    <strong>
                        ${isSent ? "You shared a post" : "Shared a post with you"}
                    </strong>

                    <p>${escapeHTML(message.postCaption || "")}</p>

                    ${message.postImage
                        ? `<img src="${escapeHTML(message.postImage)}" alt="Shared post">`
                        : ""
                    }

                    <small>${formatTime(message.createdAt)}</small>

                </div>

            `;

        }

        return `

            <div class="chat-bubble ${isSent ? "sent" : "received"}">

                ${escapeHTML(message.text || "")}

                <time>${formatTime(message.createdAt)}</time>

            </div>

        `;

    }).join("");

    chatMessages.scrollTop = chatMessages.scrollHeight;

}


// ==============================
// SEND TEXT MESSAGE
// ==============================

function sendTextMessage(recipientId, text) {

    const messages = getMessages();

    const newMessage = {

        id: "chat-" + Date.now() + "-" + Math.random().toString(36).slice(2, 8),

        type: "text",

        senderId: currentUser.id,

        recipientId: recipientId,

        text: text,

        createdAt: new Date().toISOString(),

        read: false

    };

    messages.push(newMessage);

    saveMessages(messages);

    window.createConnectlyNotification?.({
        recipientId,
        type: "message"
    });

    renderChatMessages(recipientId);

}


// ==============================
// START NEW CHAT
// ==============================

document.getElementById("messageList")?.addEventListener("change", function(event) {

    if (event.target.id !== "newChatUser") return;

    const userId = event.target.value;

    if (!userId) return;

    openChat(userId);

});


// ==============================
// OPEN EXISTING CHAT
// ==============================

document.getElementById("messageList")?.addEventListener("click", function(event) {

    const messageItem = event.target.closest("[data-chat-user]");

    if (!messageItem) return;

    openChat(messageItem.dataset.chatUser);

});


// ==============================
// PROFILE MESSAGE BUTTON SUPPORT
// ==============================

// Later, profile pages can open:
// messages.html?userId=USER_ID

function checkForNewChat() {

    const params = new URLSearchParams(window.location.search);

    const userId = params.get("userId");

    if (userId) {
        openChat(userId);
    }

}


// ==============================
// INITIALIZE
// ==============================

if (currentUser) {

    addChatStyles();

    renderInbox();

    checkForNewChat();

}

// Keep open inboxes and conversations synchronized with other tabs.
window.addEventListener("storage", event => {
    if (event.key !== MESSAGES_KEY) return;

    if (activeChatUserId) {
        markConversationRead(activeChatUserId);
    }

    renderInbox(Boolean(activeChatUserId));

    if (activeChatUserId) {
        renderChatMessages(activeChatUserId);
    }
});
