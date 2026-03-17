const User = require("../models/User");
const Submission = require("../models/Submission");


// 👤 GET ALL USERS (Admin)
exports.getAllUsers = async (req, res) => {
  try {
    const users = await User.find({})
      .select("-password")
      .sort({ createdAt: -1 });

    res.json(users);

  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};



// 🔍 GET USER BY ID
exports.getUserById = async (req, res) => {
  try {
    const user = await User.findById(req.params.id)
      .select("-password");

    if (!user) {
      return res.status(404).json({ message: "User not found" });
    }

    res.json(user);

  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};



// ✏️ UPDATE USER (Admin or Self)
exports.updateUser = async (req, res) => {
  try {
    const user = await User.findById(req.params.id);

    if (!user) {
      return res.status(404).json({ message: "User not found" });
    }

    // allow self or admin
    if (
      req.user.id !== user._id.toString() &&
      req.user.role !== "admin"
    ) {
      return res.status(401).json({ message: "Not authorized" });
    }

    user.name = req.body.name || user.name;
    user.bio = req.body.bio || user.bio;
    user.skills = req.body.skills || user.skills;
    user.avatar = req.body.avatar || user.avatar;

    const updatedUser = await user.save();

    res.json(updatedUser);

  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};



// ❌ DELETE USER (Admin only)
exports.deleteUser = async (req, res) => {
  try {
    const user = await User.findById(req.params.id);

    if (!user) {
      return res.status(404).json({ message: "User not found" });
    }

    if (req.user.role !== "admin") {
      return res.status(401).json({ message: "Admin only" });
    }

    await user.deleteOne();

    res.json({ message: "User deleted successfully" });

  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};



// 📊 USER STATS (XP + solved problems)
exports.getUserStats = async (req, res) => {
  try {
    const userId = req.params.id;

    const submissions = await Submission.find({
      user: userId,
      status: "Accepted"
    });

    const solvedProblems = new Set(
      submissions.map((s) => s.problem.toString())
    );

    const user = await User.findById(userId).select("name xp level streak");

    res.json({
      name: user.name,
      xp: user.xp,
      level: user.level,
      streak: user.streak,
      problemsSolved: solvedProblems.size
    });

  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};



// 🏆 ADD XP AFTER SUCCESS
exports.addXp = async (req, res) => {
  try {
    const { xp } = req.body;

    const user = await User.findById(req.user.id);

    user.xp += xp;

    // level system
    if (user.xp >= user.level * 100) {
      user.level += 1;
    }

    await user.save();

    res.json({
      message: "XP updated",
      xp: user.xp,
      level: user.level
    });

  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};

// 🏆 GET LEADERBOARD (Public/User)
exports.getLeaderboard = async (req, res) => {
  try {
    const users = await User.find({})
      .select("name xp level streak avatar")
      .sort({ xp: -1 })
      .limit(50); // Top 50

    res.json(users);

  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};