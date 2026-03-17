const Submission = require("../models/Submission");
const Problem = require("../models/Problem");
const User = require("../models/User");


// 🔥 SIMPLE CODE JUDGE FUNCTION (basic simulation)
const judgeCode = async (code, language, testCases) => {
  // NOTE: ye basic mock judge hai (real me Docker use karna)
  
  let passed = 0;

  for (let test of testCases) {
    // yahan real execution nahi ho raha (simulation)
    if (code.includes(test.output)) {
      passed++;
    }
  }

  if (passed === testCases.length) {
    return {
      status: "Accepted",
      runtime: Math.floor(Math.random() * 100),
      memory: Math.floor(Math.random() * 50)
    };
  } else {
    return {
      status: "Wrong Answer",
      runtime: Math.floor(Math.random() * 100),
      memory: Math.floor(Math.random() * 50)
    };
  }
};



// 🚀 SUBMIT CODE
exports.submitCode = async (req, res) => {
  try {
    const { problemId, code, language } = req.body;

    if (!problemId || !code || !language) {
      return res.status(400).json({ message: "All fields required" });
    }

    const problem = await Problem.findById(problemId);

    if (!problem) {
      return res.status(404).json({ message: "Problem not found" });
    }

    // judge code
    const result = await judgeCode(
      code,
      language,
      problem.hiddenTestCases
    );

    // save submission
    const submission = await Submission.create({
      user: req.user.id,
      problem: problemId,
      code,
      language,
      status: result.status,
      runtime: result.runtime,
      memory: result.memory
    });

    // 🏆 Reward XP on Success
    if (result.status === "Accepted") {
      const xpReward = problem.difficulty === "Easy" ? 10 : problem.difficulty === "Medium" ? 20 : 30;
      await User.findByIdAndUpdate(req.user.id, { $inc: { xp: xpReward } });
    }

    res.status(201).json({
      message: "Submission Result",
      status: result.status,
      runtime: result.runtime,
      memory: result.memory
    });

  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};



// 📄 GET MY SUBMISSIONS
exports.getMySubmissions = async (req, res) => {
  try {
    const submissions = await Submission.find({
      user: req.user.id
    })
      .populate("problem", "title difficulty")
      .sort({ createdAt: -1 });

    res.json(submissions);

  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};



// 🔍 GET SUBMISSIONS BY PROBLEM
exports.getSubmissionsByProblem = async (req, res) => {
  try {
    const submissions = await Submission.find({
      problem: req.params.problemId,
      user: req.user.id
    })
      .sort({ createdAt: -1 });

    res.json(submissions);

  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};



// ❌ DELETE SUBMISSION
exports.deleteSubmission = async (req, res) => {
  try {
    const submission = await Submission.findById(req.params.id);

    if (!submission) {
      return res.status(404).json({ message: "Submission not found" });
    }

    // security check
    if (submission.user.toString() !== req.user.id) {
      return res.status(401).json({ message: "Not authorized" });
    }

    await submission.deleteOne();

    res.json({ message: "Submission deleted" });

  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};