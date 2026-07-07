// Importing required modules
const express = require("express");
const router = express.Router();
// Importing authentication middleware
const auth = require("../middleware/auth");
// Importing comment controller functions
const {
  createComment,
  getComments,
  deleteComment,
  getMyComments,
} = require("../controllers/commentController");
// Defining routes for comment-related operations
router.get("/", getComments);

router.post("/", auth, createComment);
router.delete("/:id", auth, deleteComment);
router.get("/my-comments", auth, getMyComments);
module.exports = router;