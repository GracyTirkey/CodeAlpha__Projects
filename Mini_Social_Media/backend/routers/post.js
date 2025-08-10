const router = require('express').Router();
const auth = require('../middleware/auth');
const Post = require('../models/Post');
const multer = require('multer');

// Configure multer for file uploads
const storage = multer.diskStorage({
  destination: (req, file, cb) => {
    cb(null, './uploads/');
  },
  filename: (req, file, cb) => {
    cb(null, new Date().toISOString() + file.originalname);
  }
});

const upload = multer({ 
  storage: storage,
  limits: { fileSize: 1024 * 1024 * 5 } // 5MB
});

// Create post
router.post('/', auth, upload.single('image'), async (req, res) => {
  try {
    const post = new Post({
      user: req.user.id,
      content: req.body.content,
      image: req.file ? req.file.path : null
    });
    
    await post.save();
    res.status(201).json(post);
  } catch (err) {
    res.status(400).json({ error: err.message });
  }
});

// Get all posts
router.get('/', auth, async (req, res) => {
  try {
    const posts = await Post.find()
      .sort({ createdAt: -1 })
      .populate('user', 'username avatar')
      .populate({
        path: 'comments',
        populate: { path: 'user', select: 'username avatar' }
      });
      
    res.json(posts);
  } catch (err) {
    res.status(400).json({ error: err.message });
  }
});

// Get user posts
router.get('/user/:userId', auth, async (req, res) => {
  try {
    const posts = await Post.find({ user: req.params.userId })
      .sort({ createdAt: -1 })
      .populate('user', 'username avatar');
      
    res.json(posts);
  } catch (err) {
    res.status(400).json({ error: err.message });
  }
});

// Like post
router.post('/:id/like', auth, async (req, res) => {
  try {
    const post = await Post.findById(req.params.id);
    
    if (!post) return res.status(404).json({ error: 'Post not found' });
    
    // Check if already liked
    if (post.likes.includes(req.user.id)) {
      return res.status(400).json({ error: 'Post already liked' });
    }
    
    post.likes.push(req.user.id);
    await post.save();
    
    res.json({ message: 'Post liked successfully' });
  } catch (err) {
    res.status(400).json({ error: err.message });
  }
});

// Unlike post
router.post('/:id/unlike', auth, async (req, res) => {
  try {
    const post = await Post.findById(req.params.id);
    
    if (!post) return res.status(404).json({ error: 'Post not found' });
    
    // Check if not liked
    if (!post.likes.includes(req.user.id)) {
      return res.status(400).json({ error: 'Post not liked yet' });
    }
    
    post.likes.pull(req.user.id);
    await post.save();
    
    res.json({ message: 'Post unliked successfully' });
  } catch (err) {
    res.status(400).json({ error: err.message });
  }
});

module.exports = router;
