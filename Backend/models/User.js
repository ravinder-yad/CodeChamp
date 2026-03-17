const mongoose = require("mongoose");

const userSchema = new mongoose.Schema({
  name: {
    type: String,
    required: true
  },

  email: {
    type: String,
    required: true,
    unique: true
  },

  password: {
    type: String,
    required: true
  },

  role: {
    type: String,
    enum: ["user", "admin"],
    default: "user"
  },

  avatar: {
    type: String,
    default: ""
  },

  bio: {
    type: String,
    default: ""
  },

  skills: [String],

  xp: {
    type: Number,
    default: 0
  },

  level: {
    type: Number,
    default: 1
  },

  streak: {
    type: Number,
    default: 0
  },

  problemsSolved: [{
    type: mongoose.Schema.Types.ObjectId,
    ref: "Problem"
  }]

}, { timestamps: true });

module.exports = mongoose.model("User", userSchema);