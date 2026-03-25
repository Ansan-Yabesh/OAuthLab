# OAuthLab 🔐

### Learn Google OAuth Login — MERN Stack

A full-stack learning project built to understand how **OAuth 2.0 authentication** works in a real-world MERN application.
Users can log in using **Google or GitHub** — no passwords, no signup forms, just **secure token-based authentication**.

---

## Authentication Flow

```
Click "Login with Google"
        ↓
Redirect to Google consent screen
        ↓
Google returns authorization code to backend
        ↓
Backend exchanges code → gets user info (email, name)
        ↓
MongoDB Atlas: find or create user document
        ↓
Backend signs JWT token
        ↓
React receives & stores token
        ↓
User successfully logged-in 
```

---

## What I Learned

* Open Authorization **OAuth 2.0 authentication**
* **Google & GitHub OAuth integration**
* **JWT token-based authentication**
* **MongoDB Atlas cloud database**
* Secure login without passwords
* Full **MERN stack authentication flow**

---

## Tech Stack

* **Frontend:** React.js
* **Backend:** Node.js, Express.js
* **Database:** MongoDB Atlas
* **Authentication:** OAuth 2.0, Passport.js
* **Token:** JSON Web Token (JWT)