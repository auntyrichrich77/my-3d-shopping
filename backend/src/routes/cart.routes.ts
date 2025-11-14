import express from 'express';
import Cart from '../models/Cart.model';
import Product from '../models/Product.model';
import { protect, AuthRequest } from '../middleware/auth.middleware';
import { body, validationResult } from 'express-validator';

const router = express.Router();

// @route   GET /api/cart
// @desc    Get user's cart
// @access  Private
router.get('/', protect, async (req: AuthRequest, res) => {
  try {
    let cart = await Cart.findOne({ user: req.user!._id }).populate('items.product');

    if (!cart) {
      cart = await Cart.create({ user: req.user!._id, items: [] });
    }

    res.json({ cart });
  } catch (error: any) {
    console.error('Get cart error:', error);
    res.status(500).json({ message: 'Server error' });
  }
});

// @route   POST /api/cart
// @desc    Add item to cart
// @access  Private
router.post(
  '/',
  protect,
  [
    body('productId').notEmpty().withMessage('Product ID is required'),
    body('quantity').isInt({ min: 1 }).withMessage('Quantity must be at least 1'),
  ],
  async (req: AuthRequest, res) => {
    try {
      const errors = validationResult(req);
      if (!errors.isEmpty()) {
        return res.status(400).json({ errors: errors.array() });
      }

      const { productId, quantity } = req.body;

      // Verify product exists
      const product = await Product.findById(productId);
      if (!product || !product.isActive) {
        return res.status(404).json({ message: 'Product not found' });
      }

      // Get or create cart
      let cart = await Cart.findOne({ user: req.user!._id });
      if (!cart) {
        cart = await Cart.create({ user: req.user!._id, items: [] });
      }

      // Check if product already in cart
      const existingItemIndex = cart.items.findIndex(
        (item) => item.product.toString() === productId
      );

      if (existingItemIndex > -1) {
        // Update quantity
        cart.items[existingItemIndex].quantity += quantity;
      } else {
        // Add new item
        cart.items.push({ product: productId, quantity });
      }

      await cart.save();
      await cart.populate('items.product');

      res.json({ cart });
    } catch (error: any) {
      console.error('Add to cart error:', error);
      res.status(500).json({ message: 'Server error' });
    }
  }
);

// @route   PUT /api/cart/:itemId
// @desc    Update cart item quantity
// @access  Private
router.put(
  '/:itemId',
  protect,
  [body('quantity').isInt({ min: 1 }).withMessage('Quantity must be at least 1')],
  async (req: AuthRequest, res) => {
    try {
      const errors = validationResult(req);
      if (!errors.isEmpty()) {
        return res.status(400).json({ errors: errors.array() });
      }

      const { quantity } = req.body;
      const cart = await Cart.findOne({ user: req.user!._id });

      if (!cart) {
        return res.status(404).json({ message: 'Cart not found' });
      }

      const item = cart.items.id(req.params.itemId);
      if (!item) {
        return res.status(404).json({ message: 'Cart item not found' });
      }

      item.quantity = quantity;
      await cart.save();
      await cart.populate('items.product');

      res.json({ cart });
    } catch (error: any) {
      console.error('Update cart error:', error);
      res.status(500).json({ message: 'Server error' });
    }
  }
);

// @route   DELETE /api/cart/:itemId
// @desc    Remove item from cart
// @access  Private
router.delete('/:itemId', protect, async (req: AuthRequest, res) => {
  try {
    const cart = await Cart.findOne({ user: req.user!._id });

    if (!cart) {
      return res.status(404).json({ message: 'Cart not found' });
    }

    cart.items = cart.items.filter(
      (item) => item._id.toString() !== req.params.itemId
    );

    await cart.save();
    await cart.populate('items.product');

    res.json({ cart });
  } catch (error: any) {
    console.error('Remove from cart error:', error);
    res.status(500).json({ message: 'Server error' });
  }
});

// @route   DELETE /api/cart
// @desc    Clear cart
// @access  Private
router.delete('/', protect, async (req: AuthRequest, res) => {
  try {
    const cart = await Cart.findOne({ user: req.user!._id });

    if (!cart) {
      return res.status(404).json({ message: 'Cart not found' });
    }

    cart.items = [];
    await cart.save();

    res.json({ message: 'Cart cleared successfully', cart });
  } catch (error: any) {
    console.error('Clear cart error:', error);
    res.status(500).json({ message: 'Server error' });
  }
});

export default router;

