const sendSuccess = (res, statusCode, message, data = null) => {
  return res.status(statusCode).json({ message, data });
};

const sendError = (res, statusCode, message) => {
  return res.status(statusCode).json({ message });
};

module.exports = {
  sendSuccess,
  sendError
};