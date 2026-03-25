import mongoose from "mongoose";

const userSchema = new mongoose.Schema(
  {
    googleId: { type: String, default: null },
    githubId: { type: String, default: null },
    name: { type: String, required: true },
    email: { type: String, required: true, unique: true },
    avatar: { type: String, default: "" },
    provider: { type: String, enum: ["google", "github"], required: true },
  },
  { timestamps: true }
);

export default mongoose.model("User", userSchema);
