const Post = require('../models/post.models');
const { sendSuccess, sendError } = require('../utils/response');

// GET /posts - Get all posts
const fetchPosts = async (req, res) => {
  try {
    const posts = await Post.find().populate('author').populate('likes');
    return sendSuccess(res, 200, 'Posts fetched successfully', posts);
  } catch (error) {
    return sendError(res, 500, error.message);
  }
};

// GET /posts/:id - Get one post
const fetchPost = async (req, res) => {
  try {
    const post = await Post.findById(req.params.id).populate('author').populate('likes');
    if (!post) {
      return sendError(res, 404, 'Post not found');
    }
    return sendSuccess(res, 200, 'Post fetched successfully', post);
  } catch (error) {
    return sendError(res, 500, error.message);
  }
};

// POST /posts - Create post
const createPost = async (req, res) => {
  try {
    const { content } = req.body;

    const post = await Post.create({
      content,
      author: req.user._id
    });

    return sendSuccess(res, 201, 'Post created successfully', post);
  } catch (error) {
    return sendError(res, 400, error.message);
  }
};

// PATCH /posts/:id - Update post
const updatePost = async (req, res) => {
  try {
    const post = await Post.findById(req.params.id);

    if (!post) {
      return sendError(res, 404, 'Post not found');
    }

    if (post.author.toString() !== req.user._id.toString()) {
      return sendError(res, 403, 'Not authorized to update this post');
    }

    post.content = req.body.content ?? post.content;

    await post.save();

    return sendSuccess(res, 200, 'Post updated successfully', post);
  } catch (error) {
    return sendError(res, 400, error.message);
  }
};

// DELETE /posts/:id - Delete post
const deletePost = async (req, res) => {
  try {
    const post = await Post.findById(req.params.id);

    if (!post) {
      return sendError(res, 404, 'Post not found');
    }

    if (post.author.toString() !== req.user._id.toString()) {
      return sendError(res, 403, 'Not authorized to delete this post');
    }

    await post.deleteOne();

    return sendSuccess(res, 200, 'Post deleted successfully');
  } catch (error) {
    return sendError(res, 500, error.message);
  }
};

module.exports = {
  fetchPosts,
  fetchPost,
  createPost,
  updatePost,
  deletePost
};