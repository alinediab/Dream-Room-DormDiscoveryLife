
import mongoose from "mongoose";

const dormSchema = new mongoose.Schema({
  name: {
    type: String,
    required: true,
  },
  description: {
    type: String,
    required: true,
  },
  priceRange: {
    min: {
      type: Number,
      required: true,
    },
    max: {
      type: Number,
      required: true,
    },
  },
  hasShuttle: {
    type: Boolean,
    default: false,
  },
  hasWeeklyCleaning: {
    type: Boolean,
    default: false,
  },
  hasLaundry: {
    type: Boolean,
    default: false,
  },
  distanceToCampus: {
    type: String,
    required: true,
  },
  contactName: {
    type: String,
    required: true,
  },
  contactEmail: {
    type: String,
    required: true,
  },
  contactPhone: {
    type: String,
    required: true,
  },
  images: [String],
  createdAt: {
    type: Date,
    default: Date.now,
  },
});

export const Dorm = mongoose.model("Dorm", dormSchema);
