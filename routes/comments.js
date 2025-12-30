const express = require('express');
const router = express.Router();
const { body } = require('express-validator');
const { protect } = require('../middleware/auth');
const { createComment, getArticleComments } = require('../controllers/commentController');

router.post(
  '/',
  protect,
  [
    body('content').trim().notEmpty().withMessage('Comment content is required'),
    body('article').notEmpty().withMessage('Article ID is required'),
  ],
  createComment
);

router.get('/article/:articleId', getArticleComments);

module.exports = router;

