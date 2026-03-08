const express = require('express');
const router = express.Router();
const upload = require('../middlewares/upload');
const auth = require('../middlewares/auth');

const {
  fetchUsers,
  fetchUser,
  registerUser,
  loginUser,
  logoutUser,
  getCurrentUser,
  updateUser,
  deleteUser
} = require('../controllers/user.controllers');

// Public auth routes
router.post('/register', upload.single('profilePic'), registerUser);
router.post('/login', loginUser);

// Protected auth routes
router.post('/logout', auth, logoutUser);
router.get('/me', auth, getCurrentUser);

// Optional existing CRUD routes
router.get('/', fetchUsers);
router.get('/:id', fetchUser);
router.patch('/:id', auth, updateUser);
router.delete('/:id', auth, deleteUser);

module.exports = router;