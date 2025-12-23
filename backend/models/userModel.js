
import mongoose from "mongoose";
import bcrypt from "bcrypt";

const userSchema = new mongoose.Schema({
  email: {
    type: String,
    required: true,
    unique: true,
  },
  password: {
    type: String,
    required: true,
  },
  firstName: {
    type: String,
  },
  lastName: {
    type: String,
  },
  profileSetup: {
    type: Boolean,
    default: false,
  },
  image: {
    type: String,
    default: "",
  },
  color: {
    type: String,
    default: "#547792",
  },
  uniqueId: {
    type: String,
    unique: true,
  },
  isAdmin: {
    type: Boolean,
    default: false,
  },
  createdAt: {
    type: Date,
    default: Date.now,
  },
});

userSchema.pre("save", async function (next) {
  if (!this.isModified("password")) return next();
  
  const salt = await bcrypt.genSalt();
  this.password = await bcrypt.hash(this.password, salt);
  
  if (!this.uniqueId) {
    this.uniqueId = Math.random().toString(36).substring(2, 10).toUpperCase();
  }
  
  next();
});

export const User = mongoose.model("User", userSchema);
