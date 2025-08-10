const router = require('express').Router();
const auth = require('../middleware/auth');
const Comment = require('../models/Comment');
const Post = require('../models/Post');

// Add comment
router.post('/', auth, async (req, res) => {
  try {
    const post = await Post.findById(req.body.postId);
    
    if (!post) return res.status(404).json({ error: 'Post not found' });
    
    const comment = new Comment({
      user: req.user.id,
      post: req.body.postId,
      content: req.body.content
    });
    
    await comment.save();
    
    // Add comment reference to post
    post.comments.push(comment._id);
    await post.save();
    
    // Populate user info for immediate display
    const populatedComment = await Comment.populate(comment, {
      path: 'user',
      select: 'username avatar'
    });
    
    res.status(201).json(populatedComment);
  } catch (err) {
    res.status(400).json({ error: err.message });
  }
});

// Get comments for post
router.get('/post/:postId', auth, async (req, res) => {
  try {
    const comments = await Comment.find({ post: req.params.postId })
      .sort({ createdAt: -1 })
      .populate('user', 'username avatar');
      
    res.json(comments);
  } catch (err) {
    res.status(400).json({ error: err.message });
  }
});

module.exports = router;
