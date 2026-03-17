const mongoose = require("mongoose");

const discussionSchema = new mongoose.Schema({
  title: {
    type: String,
    required: true,
    trim: true
  },
  
  content: {
    type: String,
    required: true
  },

  category: {
    type: String,
    enum: ["General", "Doubt", "Solution", "Feedback"],
    default: "General"
  },

  tags: [String],

  problem: {
    type: mongoose.Schema.Types.ObjectId,
    ref: "Problem",
    required: false
  },

  user: {
    type: mongoose.Schema.Types.ObjectId,
    ref: "User",
    required: true
  },

  upvotes: [
    {
      type: mongoose.Schema.Types.ObjectId,
      ref: "User"
    }
  ],

  downvotes: [
    {
      type: mongoose.Schema.Types.ObjectId,
      ref: "User"
    }
  ]

}, { timestamps: true });

module.exports = mongoose.model("Discussion", discussionSchema);