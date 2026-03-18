const Problem = require("../models/Problem");


// ➕ CREATE PROBLEM (Admin)
exports.createProblem = async (req, res) => {
  try {
    const {
      title,
      description,
      difficulty,
      tags,
      constraints,
      examples,
      testCases,
      hiddenTestCases
    } = req.body;

    if (!title || !description || !difficulty) {
      return res.status(400).json({ message: "Required fields missing" });
    }

    // normalize difficulty (easy -> Easy)
    const normalizedDifficulty = difficulty.charAt(0).toUpperCase() + difficulty.slice(1).toLowerCase();

    const problem = await Problem.create({
      title,
      description,
      difficulty: normalizedDifficulty,
      tags,
      constraints,
      examples,
      testCases,
      hiddenTestCases,
      createdBy: req.user.id
    });

    res.status(201).json(problem);

  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};



// 📄 GET ALL PROBLEMS (Filter + Search)
exports.getAllProblems = async (req, res) => {
  try {
    const { difficulty, tag, search } = req.query;

    let query = {};

    if (difficulty) {
      query.difficulty = difficulty;
    }

    if (tag) {
      query.tags = tag;
    }

    if (search) {
      query.title = { $regex: search, $options: "i" };
    }

    const problems = await Problem.find(query)
      .select("-testCases -hiddenTestCases") // hide sensitive data
      .sort({ createdAt: -1 });

    res.json(problems);

  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};



// 🔍 GET SINGLE PROBLEM
exports.getProblemById = async (req, res) => {
  try {
    const problem = await Problem.findById(req.params.id)
      .select("-hiddenTestCases");

    if (!problem) {
      return res.status(404).json({ message: "Problem not found" });
    }

    res.json(problem);

  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};



// ✏️ UPDATE PROBLEM (Admin)
exports.updateProblem = async (req, res) => {
  try {
    const problem = await Problem.findById(req.params.id);

    if (!problem) {
      return res.status(404).json({ message: "Problem not found" });
    }

    problem.title = req.body.title || problem.title;
    problem.description = req.body.description || problem.description;
    problem.difficulty = req.body.difficulty || problem.difficulty;
    problem.tags = req.body.tags || problem.tags;
    problem.constraints = req.body.constraints || problem.constraints;
    problem.examples = req.body.examples || problem.examples;
    problem.testCases = req.body.testCases || problem.testCases;
    problem.hiddenTestCases = req.body.hiddenTestCases || problem.hiddenTestCases;

    const updatedProblem = await problem.save();

    res.json(updatedProblem);

  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};



// ❌ DELETE PROBLEM (Admin)
exports.deleteProblem = async (req, res) => {
  try {
    const problem = await Problem.findById(req.params.id);

    if (!problem) {
      return res.status(404).json({ message: "Problem not found" });
    }

    await problem.deleteOne();

    res.json({ message: "Problem deleted successfully" });

  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};



// ⭐ GET PROBLEMS BY TAG
exports.getProblemsByTag = async (req, res) => {
  try {
    const tag = req.params.tag;

    const problems = await Problem.find({ tags: tag })
      .select("-testCases -hiddenTestCases");

    res.json(problems);

  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};



// 🎯 GET PROBLEMS BY DIFFICULTY
exports.getProblemsByDifficulty = async (req, res) => {
  try {
    const difficulty = req.params.difficulty;

    const problems = await Problem.find({ difficulty })
      .select("-testCases -hiddenTestCases");

    res.json(problems);

  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};

// ⏭️ GET NEXT PROBLEM ID
exports.getNextProblemId = async (req, res) => {
  try {
    const currentProblem = await Problem.findById(req.params.id);
    if (!currentProblem) {
      return res.status(404).json({ message: "Problem not found" });
    }

    const nextProblem = await Problem.findOne({
      createdAt: { $gt: currentProblem.createdAt }
    })
    .sort({ createdAt: 1 })
    .select("_id");

    res.json({ nextId: nextProblem ? nextProblem._id : null });

  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};