const express = require("express");
const router = express.Router();

const {
  getAllUsers,
  getUserById,
  updateUser,
  deleteUser,
  getUserStats,
  addXp,
  getLeaderboard
} = require("../controllers/userController");

const { protect, isAdmin } = require("../middleware/authMiddleware");

// routes
router.get("/", protect, isAdmin, getAllUsers);
router.get("/:id", protect, getUserById);
router.put("/:id", protect, updateUser);
router.delete("/:id", protect, isAdmin, deleteUser);

router.get("/stats/:id", protect, getUserStats);
router.post("/xp", protect, addXp);
router.get("/leaderboard/all", protect, getLeaderboard);

module.exports = router;