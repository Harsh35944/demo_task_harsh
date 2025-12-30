const express = require('express');
const router = express.Router();
const { body } = require('express-validator');
const { protect } = require('../middleware/auth');
const {
  createArticle,
  getAllArticles,
  getArticle,
  updateArticle,
  deleteArticle,
} = require('../controllers/articleController');

router.post(
  '/',
  protect,
  [
    body('title').trim().notEmpty().withMessage('Title is required'),
    body('content').trim().notEmpty().withMessage('Content is required'),
    body('topic').notEmpty().withMessage('Topic ID is required'),
  ],
  createArticle
);

router.get('/', getAllArticles);

router.get('/:id', getArticle);

router.put(
  '/:id',
  protect,
  [
    body('title').optional().trim().notEmpty().withMessage('Title cannot be empty'),
    body('content').optional().trim().notEmpty().withMessage('Content cannot be empty'),
  ],
  updateArticle
);

router.delete('/:id', protect, deleteArticle);

module.exports = router;

