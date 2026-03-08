const express = require('express');
const router = express.Router();
const auth = require('../middlewares/auth');

const {
  createComment,
  updateComment,
  deleteComment
} = require('../controllers/comment.controllers');

// Protected comment routes
router.post('/', auth, createComment);
router.patch('/:id', auth, updateComment);
router.delete('/:id', auth, deleteComment);

module.exports = router;