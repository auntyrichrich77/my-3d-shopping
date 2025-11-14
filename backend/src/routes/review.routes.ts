import express from 'express';
import Review from '../models/Review.model';
import { protect, AuthRequest } from '../middleware/auth.middleware';
import { body, validationResult } from 'express-validator';

const router = express.Router();

// @route   GET /api/reviews
// @desc    Get all reviews
// @access  Public
router.get('/', async (req, res) => {
  try {
    const reviews = await Review.find({ isVerified: true })
      .populate('user', 'name email')
      .sort({ createdAt: -1 })
      .limit(50);

    res.json({ reviews });
  } catch (error: any) {
    console.error('Get reviews error:', error);
    res.status(500).json({ message: 'Server error' });
  }
});

// @route   POST /api/reviews
// @desc    Create review
// @access  Private
router.post(
  '/',
  protect,
  [
    body('rating').isInt({ min: 1, max: 5 }).withMessage('Rating must be between 1 and 5'),
    body('comment').notEmpty().withMessage('Comment is required'),
  ],
  async (req: AuthRequest, res) => {
    try {
      const errors = validationResult(req);
      if (!errors.isEmpty()) {
        return res.status(400).json({ errors: errors.array() });
      }

      const { rating, comment, userTitle } = req.body;

      // Check if user already has a review
      const existingReview = await Review.findOne({ user: req.user!._id });
      if (existingReview) {
        return res.status(400).json({ message: 'You have already submitted a review' });
      }

      const review = await Review.create({
        user: req.user!._id,
        userName: req.user!.name,
        userTitle: userTitle || '',
        rating,
        comment,
        isVerified: false, // Admin needs to verify
      });

      await review.populate('user', 'name email');

      res.status(201).json({ review });
    } catch (error: any) {
      console.error('Create review error:', error);
      res.status(500).json({ message: 'Server error' });
    }
  }
);

// @route   GET /api/reviews/my-review
// @desc    Get current user's review
// @access  Private
router.get('/my-review', protect, async (req: AuthRequest, res) => {
  try {
    const review = await Review.findOne({ user: req.user!._id });
    res.json({ review });
  } catch (error: any) {
    console.error('Get review error:', error);
    res.status(500).json({ message: 'Server error' });
  }
});

export default router;

