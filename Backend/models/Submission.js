const mongoose = require("mongoose");

const submissionSchema = new mongoose.Schema({
  user: {
    type: mongoose.Schema.Types.ObjectId,
    ref: "User",
    required: true
  },

  problem: {
    type: mongoose.Schema.Types.ObjectId,
    ref: "Problem",
    required: true
  },

  code: {
    type: String,
    required: true
  },

  language: {
    type: String,
    enum: ["javascript", "python", "cpp"],
    required: true
  },

  status: {
    type: String,
    enum: ["Accepted", "Wrong Answer", "TLE", "Runtime Error"],
    default: "Wrong Answer"
  },

  runtime: {
    type: Number
  },

  memory: {
    type: Number
  }

}, { timestamps: true });

module.exports = mongoose.model("Submission", submissionSchema);