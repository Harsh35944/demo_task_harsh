const { validationResult } = require('express-validator');
const Comment = require('../models/Comment');
const Article = require('../models/Article');

exports.createComment = async (req, res) => {
  try {
    const errors = validationResult(req);
    if (!errors.isEmpty()) {
      return res.status(400).json({
        success: false,
        errors: errors.array(),
      });
    }

    const { content, article } = req.body;

    const articleExists = await Article.findById(article);
    if (!articleExists) {
      return res.status(404).json({
        success: false,
        message: 'Article not found',
      });
    }

    const comment = await Comment.create({
      content,
      article,
      author: req.user._id,
    });

    await comment.populate('author', 'username email');
    await comment.populate('article', 'title');

    res.status(201).json({
      success: true,
      message: 'Comment created successfully',
      data: comment,
    });
  } catch (error) {
    res.status(500).json({
      success: false,
      message: error.message,
    });
  }
};

exports.getArticleComments = async (req, res) => {
  try {
    const comments = await Comment.find({ article: req.params.articleId })
      .populate('author', 'username email')
      .sort({ createdAt: -1 });

    res.status(200).json({
      success: true,
      data: comments,
    });
  } catch (error) {
    res.status(500).json({
      success: false,
      message: error.message,
    });
  }
};

