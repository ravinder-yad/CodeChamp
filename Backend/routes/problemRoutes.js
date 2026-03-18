const express = require("express");
const router = express.Router();

const {
  createProblem,
  getAllProblems,
  getProblemById,
  updateProblem,
  deleteProblem,
  getProblemsByTag,
  getProblemsByDifficulty,
  getNextProblemId
} = require("../controllers/problemController");

const { protect, isAdmin } = require("../middleware/authMiddleware");

// routes
router.post("/", protect, createProblem);
router.get("/", getAllProblems);
router.get("/:id/next", getNextProblemId);
router.get("/:id", getProblemById);
router.put("/:id", protect, updateProblem);
router.delete("/:id", protect, deleteProblem);

router.get("/tag/:tag", getProblemsByTag);
router.get("/difficulty/:difficulty", getProblemsByDifficulty);

module.exports = router;