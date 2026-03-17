const express = require("express");
const router = express.Router();

const {
  getLeaderboard,
  getWeeklyLeaderboard,
  getUserRank
} = require("../controllers/leaderboardController");

const { protect } = require("../middleware/authMiddleware");

// routes
router.get("/", getLeaderboard);
router.get("/weekly", getWeeklyLeaderboard);
router.get("/my-rank", protect, getUserRank);

module.exports = router;