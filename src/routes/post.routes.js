const express = require('express');
const router = express.Router();
const auth = require('../middlewares/auth');

const {
  fetchPosts,
  fetchPost,
  createPost,
  updatePost,
  deletePost
} = require('../controllers/post.controllers');

// Public read routes
router.get('/', fetchPosts);
router.get('/:id', fetchPost);

// Protected write routes
router.post('/', auth, createPost);
router.patch('/:id', auth, updatePost);
router.delete('/:id', auth, deletePost);

module.exports = router;