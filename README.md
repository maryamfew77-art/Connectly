# Connectly 💜

**Connectly** is a frontend social networking website where users can connect, share posts, explore content, interact with others, and communicate through messages.

The project is designed with a modern, vibrant interface featuring a purple and pink color theme and a responsive layout.

## 🌟 Features

### 🔐 Authentication
- User Registration (Sign Up)
- User Login and Logout
- Form validation
- Separate user sessions in different browser tabs

### 🏠 Home Feed
- View posts from users
- Create and share posts
- Like and unlike posts
- Add comments
- Follow and unfollow users

### 🔍 Explore
- Discover posts from different users
- Explore content by categories
- Search for content
- Like and comment on posts

### 👤 User Profiles
- View personal and other users' profiles
- Edit profile information
- View user posts
- Follow and unfollow users
- View followers and following lists

### 💬 Messaging
- One-to-one messaging
- Send and receive messages
- Share posts through messages
- View conversation history

### 🔔 Notifications
- Notifications for likes
- Notifications for comments
- Notifications for new followers
- Notifications for direct messages
- Unread notification count
- Mark notifications as read

### 📱 Responsive Design
- Desktop-friendly layout
- Tablet support
- Mobile-friendly interface

## 🛠️ Technologies Used

- **HTML5** – Website structure
- **CSS3** – Styling, layouts, animations, and responsive design
- **JavaScript** – Website functionality and interactivity
- **LocalStorage** – Browser-based data storage
- **SessionStorage** – User session management
- **Font Awesome / Lucide** – Icons (where used in the project)
- **Google Fonts** – Typography

## 📂 Project Structure

```text
Connectly/
│
├── index.html
├── login.html
├── signup.html
├── home.html
├── explore.html
├── profile.html
├── create-post.html
├── messages.html
│
├── css/
│   ├── style.css
│   ├── auth.css
│   ├── dashboard.css
│   ├── responsive.css
│   ├── explore.css
│   ├── profile.css
│   └── create-post.css
│
├── js/
│   ├── main.js
│   ├── auth.js
│   ├── feed.js
│   ├── explore.js
│   ├── profile.js
│   ├── create-post.js
│   ├── messages.js
│   ├── follow-lists.js
│   └── notifications.js
│
├── assets/
│   ├── images/
│   └── icons/
│
└── README.md
```

## 🚀 Getting Started

Follow these steps to run Connectly on your computer.

### 1. Clone the Repository

```bash
git clone YOUR_GITHUB_REPOSITORY_URL
```

### 2. Open the Project

Open the project folder in Visual Studio Code.

### 3. Install Live Server

If you don't already have it:

1. Open VS Code.
2. Go to Extensions.
3. Search for **Live Server**.
4. Install the extension.

### 4. Run the Website

1. Open `index.html`.
2. Right-click inside the editor.
3. Select **Open with Live Server**.
4. Connectly will open in your browser.

## 💾 How It Works

Connectly is built using frontend technologies without a backend server.

- User information and website data are stored using browser storage.
- LocalStorage is used to maintain application data.
- SessionStorage is used to manage individual browser-tab sessions.
- JavaScript handles interactions such as posts, likes, comments, follows, messages, and notifications.

**Note:** Since this is a frontend-only project, data is stored locally in the browser. It is not synchronized across different devices or separate browser profiles.

This project demonstrates frontend development concepts and browser-based application functionality. It does not provide production-level authentication or server-side data security.

## 🔮 Future Improvements

Possible future enhancements include:

- Backend integration
- Database connectivity
- Real-time messaging
- Secure authentication
- Cloud-based image uploads
- Improved privacy and account settings

## 👩‍💻 Author

**Maryam Ayub**

Software Engineering Student

## 📄 License

This project was created for educational and learning purposes.