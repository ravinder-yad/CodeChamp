const User = require("../models/User");
const Submission = require("../models/Submission");


// 🏆 GLOBAL LEADERBOARD (XP based)
exports.getLeaderboard = async (req, res) => {
  try {
    const users = await User.find({})
      .select("name xp level streak")
      .sort({ xp: -1 })
      .limit(50);

    const leaderboard = users.map((user, index) => ({
      rank: index + 1,
      name: user.name,
      xp: user.xp,
      level: user.level,
      streak: user.streak
    }));

    res.json(leaderboard);

  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};



// 🔥 WEEKLY LEADERBOARD (last 7 days submissions)
exports.getWeeklyLeaderboard = async (req, res) => {
  try {
    const lastWeek = new Date();
    lastWeek.setDate(lastWeek.getDate() - 7);

    const submissions = await Submission.find({
      createdAt: { $gte: lastWeek },
      status: "Accepted"
    }).populate("user", "name");

    // count solved problems
    const userStats = {};

    submissions.forEach((sub) => {
      const userId = sub.user._id;

      if (!userStats[userId]) {
        userStats[userId] = {
          name: sub.user.name,
          solved: 0
        };
      }

      userStats[userId].solved += 1;
    });

    const leaderboard = Object.values(userStats)
      .sort((a, b) => b.solved - a.solved)
      .map((user, index) => ({
        rank: index + 1,
        name: user.name,
        solved: user.solved
      }));

    res.json(leaderboard);

  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};



// 🎯 USER RANK FIND
exports.getUserRank = async (req, res) => {
  try {
    const users = await User.find({})
      .sort({ xp: -1 });

    const userIndex = users.findIndex(
      (u) => u._id.toString() === req.user.id
    );

    if (userIndex === -1) {
      return res.status(404).json({ message: "User not found" });
    }

    res.json({
      rank: userIndex + 1,
      name: users[userIndex].name,
      xp: users[userIndex].xp
    });

  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};