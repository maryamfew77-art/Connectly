
/* ==============================
   CONNECTLY AUTHENTICATION
================================= */

const USERS_KEY = "connectlyUsers";
const SESSION_KEY = "connectlyCurrentUser";

// Get registered users
function getUsers() {
    return JSON.parse(localStorage.getItem(USERS_KEY)) || [];
}

// Show messages
function showMessage(message, type = "error") {
    const messageBox = document.getElementById("authMessage");

    if (!messageBox) return;

    messageBox.textContent = message;
    messageBox.className = `auth-message ${type}`;
}

// Password visibility
document.querySelectorAll(".toggle-password").forEach(button => {
    button.addEventListener("click", () => {
        const target = document.getElementById(button.dataset.target);

        if (!target) return;

        if (target.type === "password") {
            target.type = "text";
            button.textContent = "Hide";
        } else {
            target.type = "password";
            button.textContent = "Show";
        }
    });
});


// ==============================
// PASSWORD STRENGTH
// ==============================

const signupPassword = document.getElementById("signupPassword");

if (signupPassword) {
    signupPassword.addEventListener("input", () => {
        const password = signupPassword.value;

        const strengthBar = document.getElementById("strengthBar");
        const strengthText = document.getElementById("strengthText");

        let score = 0;

        if (password.length >= 8) score++;
        if (/[A-Z]/.test(password)) score++;
        if (/[0-9]/.test(password)) score++;
        if (/[^A-Za-z0-9]/.test(password)) score++;

        const levels = [
            { width: "0%", text: "Use at least 8 characters.", color: "#D84B65" },
            { width: "25%", text: "Weak password", color: "#D84B65" },
            { width: "50%", text: "Fair password", color: "#E5A13B" },
            { width: "75%", text: "Good password", color: "#7857E8" },
            { width: "100%", text: "Strong password", color: "#249B70" }
        ];

        const level = password.length === 0
            ? levels[0]
            : levels[score];

        strengthBar.style.width = level.width;
        strengthBar.style.background = level.color;
        strengthText.textContent = level.text;
    });
}


// ==============================
// SIGNUP
// ==============================

const signupForm = document.getElementById("signupForm");

if (signupForm) {
    signupForm.addEventListener("submit", function(event) {
        event.preventDefault();

        const fullName = document.getElementById("fullName").value.trim();
        const username = document.getElementById("username").value.trim();
        const email = document.getElementById("signupEmail").value.trim().toLowerCase();

        const password = document.getElementById("signupPassword").value;
        const confirmPassword = document.getElementById("confirmPassword").value;

        const acceptTerms = document.getElementById("acceptTerms").checked;

        if (fullName.length < 2) {
            showMessage("Please enter your full name.");
            return;
        }

        if (!/^[a-zA-Z0-9_]{3,20}$/.test(username)) {
            showMessage("Username must be 3–20 characters and contain only letters, numbers, or underscores.");
            return;
        }

        if (password.length < 8) {
            showMessage("Password must contain at least 8 characters.");
            return;
        }

        if (password !== confirmPassword) {
            showMessage("Passwords do not match.");
            return;
        }

        if (!acceptTerms) {
            showMessage("Please accept the Terms and Conditions.");
            return;
        }

        const users = getUsers();

        const emailExists = users.some(user => user.email === email);

        if (emailExists) {
            showMessage("An account with this email already exists.");
            return;
        }

        const usernameExists = users.some(
            user => user.username.toLowerCase() === username.toLowerCase()
        );

        if (usernameExists) {
            showMessage("This username is already taken.");
            return;
        }

        const newUser = {
            id: Date.now(),
            fullName,
            username,
            email,
            password,
            bio: "",
            profileImage: "",
            followers: [],
            following: [],
            posts: [],
            createdAt: new Date().toISOString()
        };

        users.push(newUser);

        localStorage.setItem(USERS_KEY, JSON.stringify(users));

        showMessage(
            "Account created successfully! Redirecting to login...",
            "success"
        );

        signupForm.reset();

        if (signupPassword) {
            document.getElementById("strengthBar").style.width = "0%";
            document.getElementById("strengthText").textContent =
                "Use at least 8 characters.";
        }

        setTimeout(() => {
            window.location.href = "index.html";
        }, 1500);
    });
}


// ==============================
// LOGIN
// ==============================

const loginForm = document.getElementById("loginForm");

if (loginForm) {
    loginForm.addEventListener("submit", function(event) {
        event.preventDefault();

        const email = document.getElementById("loginEmail").value.trim().toLowerCase();
        const password = document.getElementById("loginPassword").value;

        const users = getUsers();

        const user = users.find(
            account =>
                account.email === email &&
                account.password === password
        );

        if (!user) {
            showMessage("Invalid email or password. Please try again.");
            return;
        }

        const currentUser = {
            id: user.id,
            fullName: user.fullName,
            username: user.username,
            email: user.email
        };

        // Each browser tab gets its own login session
        sessionStorage.setItem(
            SESSION_KEY,
            JSON.stringify(currentUser)
        );

        // Remove the old shared login session
        localStorage.removeItem(SESSION_KEY);

        showMessage("Login successful! Welcome back.", "success");

        setTimeout(() => {
            window.location.href = "home.html";
        }, 1000);
    });
}


// ==============================
// FORGOT PASSWORD DEMO
// ==============================

const forgotPassword = document.getElementById("forgotPassword");

if (forgotPassword) {
    forgotPassword.addEventListener("click", function(event) {
        event.preventDefault();

        showMessage(
            "Password recovery is not available in this frontend demo. Please create a new demo account if needed."
        );
    });
}
