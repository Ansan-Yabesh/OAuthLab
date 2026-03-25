import express from "express";
import passport from "passport";
import jwt from "jsonwebtoken";
import { protect } from "../middleware/auth.js";

const router = express.Router();

// ── Helper: sign JWT ─────────────────────────────────────────────
const signToken = (userId) =>
  jwt.sign({ userId }, process.env.JWT_SECRET, { expiresIn: "7d" });

// ── Google OAuth ─────────────────────────────────────────────────
router.get(
  "/google",
  passport.authenticate("google", {
    scope: ["profile", "email"],
    session: false,
  })
);

router.get(
  "/google/callback",
  passport.authenticate("google", { session: false, failureRedirect: "/auth/failure" }),
  (req, res) => {
    const token = signToken(req.user._id);
    // Redirect to frontend with token in query param
    res.redirect(`${process.env.CLIENT_URL}/auth/success?token=${token}`);
  }
);

// ── GitHub OAuth ─────────────────────────────────────────────────
router.get(
  "/github",
  passport.authenticate("github", {
    scope: ["user:email"],
    session: false,
  })
);

router.get(
  "/github/callback",
  passport.authenticate("github", { session: false, failureRedirect: "/auth/failure" }),
  (req, res) => {
    const token = signToken(req.user._id);
    res.redirect(`${process.env.CLIENT_URL}/auth/success?token=${token}`);
  }
);

// ── Failure ──────────────────────────────────────────────────────
router.get("/failure", (req, res) => {
  res.redirect(`${process.env.CLIENT_URL}/login?error=oauth_failed`);
});

// ── Get current user (protected) ─────────────────────────────────
router.get("/me", protect, (req, res) => {
  res.json({
    user: {
      id: req.user._id,
      name: req.user.name,
      email: req.user.email,
      avatar: req.user.avatar,
      provider: req.user.provider,
    },
  });
});

// ── Logout ───────────────────────────────────────────────────────
router.post("/logout", protect, (req, res) => {
  // JWT is stateless; client just deletes the token
  res.json({ message: "Logged out successfully" });
});

export default router;
