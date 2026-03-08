const jwt = require('jsonwebtoken');
const User = require('../models/user.models');
const { sendError } = require('../utils/response');

const auth = async (req, res, next) => {
  try {
    const token = req.cookies.token;

    if (!token) {
      return sendError(res, 401, 'Not authorized. No token provided.');
    }

    const decoded = jwt.verify(token, process.env.JWT_SECRET);

    const user = await User.findById(decoded.id);

    if (!user) {
      return sendError(res, 404, 'User not found.');
    }

    req.user = user;
    next();
  } catch (error) {
    return sendError(res, 401, 'Not authorized. Invalid token.');
  }
};

module.exports = auth;