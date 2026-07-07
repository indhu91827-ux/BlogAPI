const Comment = require("../models/Comment");
exports.createComment = async (req, res) => {
  try {
    const { text, post } = req.body;

    const comment = await Comment.create({
      text,
      post,
      user: req.user.userId,
    });

    res.status(201).json(comment);
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};
//get comments
exports.getComments = async (req, res) => {
  try {
    const comments = await Comment.find()
      .populate("user", "username")
      .populate("post", "title");

    res.json(comments);
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};
//delete comment
exports.deleteComment = async (req, res) => {
  try {
    await Comment.findByIdAndDelete(req.params.id);

    res.json({
      message: "Comment deleted",
    });
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};

exports.getMyComments = async (req, res) => {
  try {

    const comments = await Comment.find({
      user: req.user.userId,
    })
      .populate("post", "title")
      .sort({
        createdAt: -1,
      });

    res.json(comments);

  } catch (error) {
    res.status(500).json({
      message: error.message,
    });
  }
};