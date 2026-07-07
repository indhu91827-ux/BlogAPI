const User = require("../models/User");
const Post = require("../models/Post");
const Comment = require("../models/Comment");

exports.getProfile = async (req, res) => {
  try {
    const userId = req.user.userId;

    const user = await User.findById(userId).select("-password");

    if (!user) {
      return res.status(404).json({
        message: "User not found",
      });
    }

    const totalPosts = await Post.countDocuments({
      author: userId,
    });

    const totalComments = await Comment.countDocuments({
      user: userId,
    });

    res.json({
      ...user.toObject(),
      totalPosts,
      totalComments,
    });

  } catch (error) {
    res.status(500).json({
      message: error.message,
    });
  }
};