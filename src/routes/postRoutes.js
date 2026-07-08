const express = require("express");
const router = express.Router();

const auth = require("../middleware/auth");
const { validatePost } = require("../middleware/validate");

const {
    getAllPosts,
    getPostById,
    createPost,
    updatePost,
    deletePost
} = require("../controllers/postController");

// Public Routes
router.get("/", getAllPosts);
router.get("/:id", getPostById);

// Protected Routes
router.post("/", auth, validatePost, createPost);
router.put("/:id", auth, updatePost);
router.delete("/:id", auth, deletePost);

module.exports = router;