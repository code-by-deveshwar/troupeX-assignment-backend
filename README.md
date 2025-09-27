🎬 TroupeX Assignment — Mini LinkedIn-Style App for Creatives (Backend)
📌 Overview

This project is the backend for a LinkedIn-style platform for creative professionals (actors, editors, writers, cinematographers, etc.).
It demonstrates authentication, feed, profile, jobs/gigs, and applications using Node.js + Express + MongoDB.

🚀 Features
✅ Authentication

Login with phone/email → OTP (123456 mock).

JWT-based auth (access + refresh tokens).

Refresh flow & logout (hashed refresh tokens).

✅ Profile

View profile (GET /api/users/me).

Update profile (PUT /api/users/me).

✅ Feed

Create post.

Get posts (cursor-based pagination).

Like/Unlike posts.

Add comments.

Get comments.

✅ Jobs & Applications

List jobs with filters + pagination (cursor).

Job detail view.

Apply to a job.

Track “My Applications”.

🛠 Tech Stack

Backend: Node.js, Express

Database: MongoDB + Mongoose

Auth: JWT (access & refresh tokens)

Validation: express-validator

Security: hashed refresh tokens, JWT expiry, CORS, Helmet (optional)

📂 Project Structure
src/
 ├── controllers/   # Business logic
 ├── middlewares/   # Auth + validation
 ├── models/        # Mongoose schemas
 ├── routes/        # API routes
 └── server.js      # Entry point
seed.js             # Demo data script
.env.example        # Environment config

⚙️ Setup Instructions
1. Clone Repo
git clone https://github.com/your-username/troupeX-assignment-backend.git
cd troupeX-assignment-backend

2. Install Dependencies
npm install

3. Environment Variables

Create .env (see .env.example):

PORT=8000
MONGO_URI=mongodb://localhost:27017/creatives_db
JWT_ACCESS_SECRET=supersecretaccesstokenkey
JWT_REFRESH_SECRET=supersecretrefreshtokenkey

4. Seed Demo Data
npm run seed


This creates:

25 Users

25 Posts

20 Jobs

40 Comments

30 Applications

5. Run Server
npm run dev


Server runs at:
👉 http://localhost:8000

📌 API Endpoints
Auth

POST /api/auth/login → request OTP

POST /api/auth/verify → verify OTP, issue JWT

POST /api/auth/refresh → refresh access token

POST /api/auth/logout → revoke refresh token

Profile

GET /api/users/me

PUT /api/users/me

Feed

POST /api/posts → create post

GET /api/posts?limit=10&cursor=<postId> → get posts

POST /api/posts/:id/like → like/unlike

POST /api/posts/:id/comments → add comment

GET /api/posts/:id/comments → list comments

Jobs

GET /api/jobs?role=Editor&location=Mumbai&minPay=30000&limit=10&cursor=<jobId>

GET /api/jobs/:id

POST /api/jobs/:id/apply

GET /api/applications/me

🔒 Security Considerations

JWT access tokens expire in 15 min.

Refresh tokens expire in 7 days, stored hashed in DB.

Input validation on key routes (posts, comments, auth).

CORS enabled.

Helmet & rate-limiting can be added for production.

⚡ Performance Notes

Cursor-based pagination implemented for posts and jobs.

Minimal fields populated to reduce DB load.

Indexes: user identifiers, references in posts/comments.

✅ Evaluation Criteria Coverage

Product completeness ✔

Backend design & quality ✔

Security & correctness ✔

Performance & scalability ✔ (cursor-based pagination)

Developer experience ✔ (seed script, .env.example, clean code)

Stretch goals ❌ (not implemented, optional)

📹 Demo Video

👉 Include a short Loom/Zoom recording showing:

Login → OTP verify → token issued

Creating a post → retrieving feed

Like/unlike → comments

Browsing jobs → applying → “My Applications”