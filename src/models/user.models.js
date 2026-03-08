const mongoose = require('mongoose');

const userSchema = new mongoose.Schema({
  username: {
    type: String,
    required: true,
    unique: true
  },
  email: {
    type: String,
    required: true,
    unique: true,
    lowercase: true
  },
  password: {
    type: String,
    required: true,
    select: false
  },
  fullName: {
    type: String,
    required: true
  },
  bio: {
    type: String,
    minLength: 20
  },
  profilePic: {
    type: String
  }
}, { timestamps: true });

module.exports = mongoose.model('User', userSchema);