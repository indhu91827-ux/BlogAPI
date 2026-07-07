// Importing required modules
const express = require("express");
const router = express.Router();
// Importing authentication middleware
const auth = require("../middleware/auth");
// Importing post controller functions
const {
  createPost,
  getPosts,
  getPostById,
  updatePost,
  deletePost,
  searchPosts,
  getMyPosts,
} = require("../controllers/postController");
// Defining routes for post-related operations
router.post("/", auth, createPost);
router.get("/my-posts", auth, getMyPosts);
router.get("/", getPosts);
router.get("/search", searchPosts);
router.get("/:id", getPostById);
router.put("/:id", auth, updatePost);
router.delete("/:id", auth, deletePost);
// Export the router instance for use in other parts of the application
module.exports = router;