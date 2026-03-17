const Discussion = require("../models/Discussion");
const Comment = require("../models/Comment");

// ➕ CREATE DISCUSSION
exports.createDiscussion = async (req, res) => {
  try {
    const { title, content, category, tags, problem } = req.body;

    if (!title || !content) {
      return res.status(400).json({ message: "Title and content are required" });
    }

    const discussion = await Discussion.create({
      title,
      content,
      category,
      tags,
      problem: problem || null,
      user: req.user.id
    });

    res.status(201).json(discussion);
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};

// 📄 GET ALL DISCUSSIONS (Filter + Search)
exports.getAllDiscussions = async (req, res) => {
  try {
    const { category, tag, problem, search } = req.query;

    let query = {};
    if (category) query.category = category;
    if (tag) query.tags = tag;
    if (problem) query.problem = problem;
    if (search) {
      query.$or = [
        { title: { $regex: search, $options: "i" } },
        { content: { $regex: search, $options: "i" } }
      ];
    }

    const discussions = await Discussion.find(query)
      .populate("user", "name avatar")
      .populate("problem", "title")
      .sort({ createdAt: -1 });

    res.json(discussions);
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};

// 🔍 GET SINGLE DISCUSSION
exports.getDiscussionById = async (req, res) => {
  try {
    const discussion = await Discussion.findById(req.params.id)
      .populate("user", "name avatar")
      .populate("problem", "title");

    if (!discussion) {
      return res.status(404).json({ message: "Discussion not found" });
    }

    res.json(discussion);
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};

// 🗳️ TOGGLE UPVOTE
exports.toggleUpvote = async (req, res) => {
  try {
    const discussion = await Discussion.findById(req.params.id);
    if (!discussion) return res.status(404).json({ message: "Discussion not found" });

    const userId = req.user.id;
    const upvoteIndex = discussion.upvotes.indexOf(userId);

    if (upvoteIndex > -1) {
      discussion.upvotes.splice(upvoteIndex, 1);
    } else {
      discussion.upvotes.push(userId);
      // Remove from downvotes if exists
      const downvoteIndex = discussion.downvotes.indexOf(userId);
      if (downvoteIndex > -1) discussion.downvotes.splice(downvoteIndex, 1);
    }

    await discussion.save();
    res.json({ upvotes: discussion.upvotes.length, downvotes: discussion.downvotes.length });
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};

// 💬 ADD COMMENT
exports.addComment = async (req, res) => {
  try {
    const { content, parentComment } = req.body;
    const discussionId = req.params.id;

    const comment = await Comment.create({
      discussion: discussionId,
      user: req.user.id,
      content,
      parentComment: parentComment || null
    });

    const populatedComment = await Comment.findById(comment._id).populate("user", "name avatar");
    res.status(201).json(populatedComment);
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};

// 📄 GET COMMENTS FOR DISCUSSION
exports.getComments = async (req, res) => {
  try {
    const comments = await Comment.find({ discussion: req.params.id })
      .populate("user", "name avatar")
      .sort({ createdAt: 1 });

    res.json(comments);
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};
