const express = require("express");
const router = express.Router();
const {
  createDiscussion,
  getAllDiscussions,
  getDiscussionById,
  toggleUpvote,
  addComment,
  getComments
} = require("../controllers/discussionController");
const { protect } = require("../middleware/authMiddleware");

// ➕ CREATE DISCUSSION
router.post("/", protect, createDiscussion);

// 📄 GET ALL DISCUSSIONS
router.get("/", getAllDiscussions);

// 🔍 GET SINGLE DISCUSSION
router.get("/:id", getDiscussionById);

// 🗳️ TOGGLE UPVOTE
router.post("/:id/upvote", protect, toggleUpvote);

// 💬 ADD COMMENT
router.post("/:id/comments", protect, addComment);

// 📄 GET COMMENTS FOR DISCUSSION
router.get("/:id/comments", getComments);

module.exports = router;
