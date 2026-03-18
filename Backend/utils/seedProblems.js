const mongoose = require("mongoose");
const dotenv = require("dotenv");
const Problem = require("../models/Problem");
const User = require("../models/User");

dotenv.config({ path: "../.env" });

const seedProblems = async () => {
  try {
    await mongoose.connect(process.env.MONGO_URI || "mongodb://localhost:27017/codechamp");
    console.log("📡 Connected to MongoDB for seeding...");

    let user = await User.findOne();
    if (!user) {
      user = await User.create({
        name: "System",
        email: "system@codechamp.com",
        password: "hashedpassword123",
        xp: 0
      });
    }

    // 1. Longest Palindrome (With Real Test Cases)
    const mainProblem = {
      title: "Longest Palindrome",
      description: "Given a string s, return the longest palindromic substring in s.\n\nExample code structure:\n\n```javascript\nfunction solve(s) {\n  // your logic\n  return \"\"; \n}\n```",
      difficulty: "Medium",
      tags: ["String", "DP"],
      constraints: "1 <= s.length <= 1000",
      examples: [
        { input: "\"babad\"", output: "\"bab\"", explanation: "\"aba\" is also valid." }
      ],
      testCases: [
        { input: "\"babad\"", output: "\"bab\"" },
        { input: "\"cbbd\"", output: "\"bb\"" }
      ],
      hiddenTestCases: [
        { input: "\"a\"", output: "\"a\"" },
        { input: "\"ac\"", output: "\"a\"" },
        { input: "\"racecar\"", output: "\"racecar\"" }
      ],
      createdBy: user._id
    };

    await Problem.findOneAndUpdate({ title: "Longest Palindrome" }, mainProblem, { upsert: true });

    console.log("✨ Seeding complete! Longest Palindrome updated with real test cases.");
    process.exit();
  } catch (error) {
    console.error("❌ Seeding failed:", error);
    process.exit(1);
  }
};

seedProblems();
