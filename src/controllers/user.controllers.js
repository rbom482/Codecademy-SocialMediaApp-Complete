const bcrypt = require('bcryptjs');
const jwt = require('jsonwebtoken');
const User = require('../models/user.models');
const { sendSuccess, sendError } = require('../utils/response');

// helper function to create JWT
const generateToken = (userId) => {
  return jwt.sign(
    { id: userId },
    process.env.JWT_SECRET,
    { expiresIn: process.env.JWT_EXPIRES_IN || '1d' }
  );
};

// helper function to send safe user response
const formatUserResponse = (user) => {
  return {
    _id: user._id,
    username: user.username,
    email: user.email,
    fullName: user.fullName,
    bio: user.bio,
    profilePic: user.profilePic,
    createdAt: user.createdAt,
    updatedAt: user.updatedAt
  };
};

// GET /users - Get all users
const fetchUsers = async (req, res) => {
  try {
    const users = await User.find();
    return sendSuccess(res, 200, 'Users fetched successfully', users);
  } catch (error) {
    return sendError(res, 500, error.message);
  }
};

// GET /users/:id - Get one user
const fetchUser = async (req, res) => {
  try {
    const user = await User.findById(req.params.id);
    if (!user) {
      return sendError(res, 404, 'User not found');
    }
    return sendSuccess(res, 200, 'User fetched successfully', user);
  } catch (error) {
    return sendError(res, 500, error.message);
  }
};

// POST /users/register
const registerUser = async (req, res) => {
  try {
    const { username, email, password, fullName, bio, profilePic } = req.body;

    if (!username || !email || !password || !fullName) {
      return sendError(res, 400, 'username, email, password, and fullName are required');
    }

    const existingUser = await User.findOne({
      $or: [
        { email: email.toLowerCase().trim() },
        { username: username.trim() }
      ]
    });

    if (existingUser) {
      return sendError(res, 400, 'User with that email or username already exists');
    }

    const hashedPassword = await bcrypt.hash(password, 10);

    const userData = {
      username: username.trim(),
      email: email.toLowerCase().trim(),
      password: hashedPassword,
      fullName: fullName.trim(),
      bio,
      profilePic
    };

    if (req.file) {
      userData.profilePic = req.file.path;
    }

    const user = await User.create(userData);

    return sendSuccess(res, 201, 'User registered successfully', {
      user: formatUserResponse(user)
    });
  } catch (error) {
    return sendError(res, 400, error.message);
  }
};

// POST /users/login
const loginUser = async (req, res) => {
  try {
    const { email, password } = req.body;

    if (!email || !password) {
      return sendError(res, 400, 'Email and password are required');
    }

    const user = await User.findOne({
      email: email.toLowerCase().trim()
    }).select('+password');

    if (!user) {
      return sendError(res, 401, 'Invalid email or password');
    }

    const isMatch = await bcrypt.compare(password, user.password);

    if (!isMatch) {
      return sendError(res, 401, 'Invalid email or password');
    }

    const token = generateToken(user._id);

    res.cookie('token', token, {
      httpOnly: true,
      secure: false, // change to true in production with HTTPS
      sameSite: 'lax',
      maxAge: 24 * 60 * 60 * 1000
    });

    return sendSuccess(res, 200, 'Login successful', {
      user: formatUserResponse(user)
    });
  } catch (error) {
    return sendError(res, 500, error.message);
  }
};

// POST /users/logout
const logoutUser = async (req, res) => {
  try {
    res.clearCookie('token');
    return sendSuccess(res, 200, 'Logout successful');
  } catch (error) {
    return sendError(res, 500, error.message);
  }
};

// GET /users/me
const getCurrentUser = async (req, res) => {
  try {
    return sendSuccess(res, 200, 'Current user fetched successfully', req.user);
  } catch (error) {
    return sendError(res, 500, error.message);
  }
};

// PATCH /users/:id - Update user
const updateUser = async (req, res) => {
  try {
    const user = await User.findByIdAndUpdate(
      req.params.id,
      req.body,
      { new: true, runValidators: true }
    );
    if (!user) {
      return sendError(res, 404, 'User not found');
    }
    return sendSuccess(res, 200, 'User updated successfully', user);
  } catch (error) {
    return sendError(res, 400, error.message);
  }
};

// DELETE /users/:id - Delete user
const deleteUser = async (req, res) => {
  try {
    const user = await User.findByIdAndDelete(req.params.id);
    if (!user) {
      return sendError(res, 404, 'User not found');
    }
    return sendSuccess(res, 200, 'User deleted successfully');
  } catch (error) {
    return sendError(res, 500, error.message);
  }
};

module.exports = {
  fetchUsers,
  fetchUser,
  registerUser,
  loginUser,
  logoutUser,
  getCurrentUser,
  updateUser,
  deleteUser
};