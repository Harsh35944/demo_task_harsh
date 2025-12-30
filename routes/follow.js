const express = require('express');
const router = express.Router();
const { protect } = require('../middleware/auth');
const {
  followUser,
  unfollowUser,
  getFollowingArticles,
} = require('../controllers/followController');

router.post('/:userId', protect, followUser);

router.delete('/:userId', protect, unfollowUser);

router.get('/following/articles', protect, getFollowingArticles);

module.exports = router;

