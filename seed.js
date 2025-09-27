import dotenv from "dotenv";
import mongoose from "mongoose";
import User from "./src/models/user.js";
import Post from "./src/models/post.js";
import Job from "./src/models/job.js";
import Comment from "./src/models/comment.js";
import Application from "./src/models/application.js";

dotenv.config();

const MONGO_URI = process.env.MONGO_URI || "mongodb://localhost:27017/creatives_db";

const randomItem = (arr) => arr[Math.floor(Math.random() * arr.length)];

const seedData = async () => {
  try {
    await mongoose.connect(MONGO_URI);

    console.log("🗑 Clearing old data...");
    await User.deleteMany();
    await Post.deleteMany();
    await Job.deleteMany();
    await Comment.deleteMany();
    await Application.deleteMany();

    // --- USERS ---
    console.log("🌱 Seeding users...");
    const sampleSkills = [
      "Editing",
      "Cinematography",
      "Acting",
      "Directing",
      "Screenwriting",
      "Sound Design",
      "Casting",
      "VFX",
      "Color Grading",
      "Budgeting"
    ];

    const users = [];
    for (let i = 1; i <= 25; i++) {
      users.push({
        identifier: `user${i}@demo.io`,
        name: `User ${i}`,
        headline: randomItem(["Actor", "Director", "Editor", "Producer", "Writer"]),
        skills: [randomItem(sampleSkills), randomItem(sampleSkills)],
        location: randomItem(["Mumbai", "Hyderabad", "Delhi", "Bangalore", "Chennai"]),
        avatarURL: `https://picsum.photos/seed/${i}/120`
      });
    }
    const createdUsers = await User.insertMany(users);

    // --- POSTS ---
    console.log("🌱 Seeding posts...");
    const posts = [];
    for (let i = 1; i <= 25; i++) {
      const user = randomItem(createdUsers);
      posts.push({
        authorId: user._id,
        text: randomItem([
          "Looking for an experienced short-film editor.",
          "Sharing some tips for cinematography.",
          "Open to collaborate on indie projects.",
          "Casting call for a short film.",
          "Sound design insights from my last project."
        ]),
        imageUrl: Math.random() > 0.5 ? `https://picsum.photos/seed/post${i}/600/400` : null,
        likeCount: 0,
        commentCount: 0
      });
    }
    const createdPosts = await Post.insertMany(posts);

    // --- JOBS ---
    console.log("🌱 Seeding jobs...");
    const jobs = [];
    for (let i = 1; i <= 20; i++) {
      jobs.push({
        title: randomItem(["Video Editor", "Line Producer", "Actor", "Assistant Director", "Screenwriter"]),
        company: randomItem(["Studio K", "IndieWorks", "CineMax", "FilmHouse", "Creative Hub"]),
        location: randomItem(["Mumbai", "Hyderabad", "Delhi", "Bangalore", "Chennai"]),
        payMin: 20000 + Math.floor(Math.random() * 20000),
        payMax: 40000 + Math.floor(Math.random() * 30000),
        description: randomItem([
          "Work on episodic content for a web series.",
          "Manage schedules and budgeting for a feature film.",
          "Edit promotional videos for a campaign.",
          "Support casting process for an upcoming film.",
          "Collaborate on indie film projects."
        ])
      });
    }
    const createdJobs = await Job.insertMany(jobs);

    // --- COMMENTS ---
    console.log("🌱 Seeding comments...");
    const comments = [];
    for (let i = 0; i < 40; i++) {
      const user = randomItem(createdUsers);
      const post = randomItem(createdPosts);
      comments.push({
        postId: post._id,
        authorId: user._id,
        text: randomItem([
          "This is great!",
          "I’m interested, can we connect?",
          "Thanks for sharing this.",
          "Looking forward to collaborating.",
          "Nice insights!"
        ])
      });

      // update commentCount on post
      post.commentCount += 1;
      await post.save();
    }
    await Comment.insertMany(comments);

    // --- APPLICATIONS ---
    console.log("🌱 Seeding applications...");
    const applications = [];
    for (let i = 0; i < 30; i++) {
      const user = randomItem(createdUsers);
      const job = randomItem(createdJobs);

      applications.push({
        jobId: job._id,
        userId: user._id,
        status: randomItem(["applied", "reviewed", "accepted", "rejected"])
      });
    }
    await Application.insertMany(applications);

    console.log("✅ Seeding complete with 25 users, 25 posts, 20 jobs, 40 comments, 30 applications!");
    process.exit(0);
  } catch (err) {
    console.error("❌ Seeding error:", err);
    process.exit(1);
  }
};

seedData();
