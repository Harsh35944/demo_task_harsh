const express = require('express');
const router = express.Router();
const { body } = require('express-validator');
const { protect } = require('../middleware/auth');
const { createTopic, getAllTopics } = require('../controllers/topicController');

router.post(
  '/',
  protect,
  [
    body('name').trim().notEmpty().withMessage('Topic name is required'),
  ],
  createTopic
);

router.get('/', getAllTopics);

module.exports = router;

