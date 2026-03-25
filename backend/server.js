import express from "express";
import cors from "cors";
import mongoose from "mongoose";
import passport from "passport";
import dotenv from "dotenv";
import { configurePassport } from "./config/passport.js";
import authRoutes from "./routes/auth.js";

dotenv.config();

const app = express();
const PORT = process.env.PORT || 5000;

// ── Middleware ───────────────────────────────────────────────────
app.use(
  cors({
    origin: process.env.CLIENT_URL,
    credentials: true,
  })
);
app.use(express.json());
app.use(express.urlencoded({ extended: true }));

// ── Passport (no sessions — JWT only) ───────────────────────────
configurePassport();
app.use(passport.initialize());

// ── Routes ───────────────────────────────────────────────────────
app.use("/auth", authRoutes);

app.get("/", (req, res) => res.json({ message: "OAuth API running ✓" }));

// ── MongoDB + Start ──────────────────────────────────────────────
mongoose
  .connect(process.env.MONGODB_URI)
  .then(() => {
    console.log("✅ MongoDB connected");
    app.listen(PORT, () => console.log(`🚀 Server running on port ${PORT}`));
  })
  .catch((err) => {
    console.error("❌ MongoDB connection error:", err.message);
    process.exit(1);
  });
