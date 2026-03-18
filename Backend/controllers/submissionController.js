const Submission = require("../models/Submission");
const Problem = require("../models/Problem");
const User = require("../models/User");


const runCode = require("../utils/codeRunner");

// 🔥 REAL CODE JUDGE FUNCTION
const judgeCode = async (code, language, testCases) => {
  let passed = 0;
  let maxRuntime = 0;
  let maxMemory = 0;

  for (let test of testCases) {
    // Parse input (could be a string or JSON)
    let inputVal;
    try {
      inputVal = JSON.parse(test.input);
    } catch (e) {
      inputVal = test.input;
    }

    const result = await runCode(code, language, inputVal);

    if (result.status !== "Success") {
      return result; // Return TLE or Runtime Error immediately
    }

    // Compare output
    // Normalize outputs for comparison (remove quotes, trim)
    const normalizedActual = result.output.replace(/^"|"$/g, '').trim();
    const normalizedExpected = test.output.replace(/^"|"$/g, '').trim();

    if (normalizedActual === normalizedExpected) {
      passed++;
      maxRuntime = Math.max(maxRuntime, result.runtime);
      maxMemory = Math.max(maxMemory, parseFloat(result.memory));
    } else {
      return {
        status: "Wrong Answer",
        runtime: result.runtime,
        memory: result.memory,
        actual: normalizedActual,
        expected: normalizedExpected
      };
    }
  }

  return {
    status: "Accepted",
    runtime: maxRuntime,
    memory: maxMemory.toFixed(1)
  };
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