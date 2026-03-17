const express = require("express");
const router = express.Router();

const {
  submitCode,
  getMySubmissions,
  getSubmissionsByProblem,
  deleteSubmission
} = require("../controllers/submissionController");

const { protect } = require("../middleware/authMiddleware");

// routes
router.post("/", protect, submitCode);
router.get("/my", protect, getMySubmissions);
router.get("/problem/:problemId", protect, getSubmissionsByProblem);
router.delete("/:id", protect, deleteSubmission);

module.exports = router;