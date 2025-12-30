const Follow = require('../models/Follow');
const User = require('../models/User');
const Article = require('../models/Article');

exports.followUser = async (req, res) => {
  try {
    const { userId } = req.params;

    const userToFollow = await User.findById(userId);
    if (!userToFollow) {
      return res.status(404).json({
        success: false,
        message: 'User not found',
      });
    }

    const existingFollow = await Follow.findOne({
      follower: req.user._id,
      following: userId,
    });

    if (existingFollow) {
      return res.status(400).json({
        success: false,
        message: 'Already following this user',
      });
    }

    const follow = await Follow.create({
      follower: req.user._id,
      following: userId,
    });

    res.status(201).json({
      success: true,
      message: 'User followed successfully',
      data: follow,
    });
  } catch (error) {
    if (error.statusCode === 400) {
      return res.status(400).json({
        success: false,
        message: error.message,
      });
    }
    res.status(500).json({
      success: false,
      message: error.message,
    });
  }
};

exports.unfollowUser = async (req, res) => {
  try {
    const { userId } = req.params;

    const follow = await Follow.findOne({
      follower: req.user._id,
      following: userId,
    });

    if (!follow) {
      return res.status(404).json({
        success: false,
        message: 'Not following this user',
      });
    }

    await follow.deleteOne();

    res.status(200).json({
      success: true,
      message: 'User unfollowed successfully',
    });
  } catch (error) {
    res.status(500).json({
      success: false,
      message: error.message,
    });
  }
};

exports.getFollowingArticles = async (req, res) => {
  try {
    const page = parseInt(req.query.page) || 1;
    const limit = parseInt(req.query.limit) || 10;
    const skip = (page - 1) * limit;

    const follows = await Follow.find({ follower: req.user._id });
    const followingIds = follows.map((follow) => follow.following);

    if (followingIds.length === 0) {
      return res.status(200).json({
        success: true,
        message: 'You are not following anyone yet',
        data: [],
        pagination: {
          page,
          limit,
          total: 0,
          pages: 0,
        },
      });
    }

    const articles = await Article.find({ author: { $in: followingIds } })
      .populate('topic', 'name description')
      .populate('author', 'username email')
      .sort({ createdAt: -1 })
      .skip(skip)
      .limit(limit);

    const total = await Article.countDocuments({ author: { $in: followingIds } });

    res.status(200).json({
      success: true,
      data: articles,
      pagination: {
        page,
        limit,
        total,
        pages: Math.ceil(total / limit),
      },
    });
  } catch (error) {
    res.status(500).json({
      success: false,
      message: error.message,
    });
  }
};

