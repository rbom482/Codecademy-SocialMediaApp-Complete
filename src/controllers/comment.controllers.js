const Comment = require('../models/comment.models');
const { sendSuccess, sendError } = require('../utils/response');

// POST /comments - Create comment
const createComment = async (req, res) => {
  try {
    const { content, post } = req.body;

    const comment = await Comment.create({
      content,
      post,
      author: req.user._id
    });

    return sendSuccess(res, 201, 'Comment created successfully', comment);
  } catch (error) {
    return sendError(res, 400, error.message);
  }
};

// PATCH /comments/:id - Update comment
const updateComment = async (req, res) => {
  try {
    const comment = await Comment.findById(req.params.id);

    if (!comment) {
      return sendError(res, 404, 'Comment not found');
    }

    if (comment.author.toString() !== req.user._id.toString()) {
      return sendError(res, 403, 'Not authorized to update this comment');
    }

    comment.content = req.body.content ?? comment.content;

    await comment.save();

    return sendSuccess(res, 200, 'Comment updated successfully', comment);
  } catch (error) {
    return sendError(res, 400, error.message);
  }
};

// DELETE /comments/:id - Delete comment
const deleteComment = async (req, res) => {
  try {
    const comment = await Comment.findById(req.params.id);

    if (!comment) {
      return sendError(res, 404, 'Comment not found');
    }

    if (comment.author.toString() !== req.user._id.toString()) {
      return sendError(res, 403, 'Not authorized to delete this comment');
    }

    await comment.deleteOne();

    return sendSuccess(res, 200, 'Comment deleted successfully');
  } catch (error) {
    return sendError(res, 500, error.message);
  }
};

module.exports = {
  createComment,
  updateComment,
  deleteComment
};