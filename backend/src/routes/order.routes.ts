import express from 'express';
import Order from '../models/Order.model';
import Cart from '../models/Cart.model';
import Product from '../models/Product.model';
import { protect, AuthRequest } from '../middleware/auth.middleware';
import { body, validationResult } from 'express-validator';

const router = express.Router();

// @route   POST /api/orders
// @desc    Create new order
// @access  Private
router.post(
  '/',
  protect,
  [
    body('shippingAddress.name').notEmpty().withMessage('Name is required'),
    body('shippingAddress.phone').notEmpty().withMessage('Phone is required'),
    body('shippingAddress.address').notEmpty().withMessage('Address is required'),
    body('paymentMethod').isIn(['airtel', 'mtn', 'zamtel']).withMessage('Invalid payment method'),
    body('paymentAccount').notEmpty().withMessage('Payment account is required'),
  ],
  async (req: AuthRequest, res) => {
    try {
      const errors = validationResult(req);
      if (!errors.isEmpty()) {
        return res.status(400).json({ errors: errors.array() });
      }

      // Get user's cart
      const cart = await Cart.findOne({ user: req.user!._id }).populate('items.product');
      if (!cart || cart.items.length === 0) {
        return res.status(400).json({ message: 'Cart is empty' });
      }

      // Calculate total and prepare order items
      let total = 0;
      const orderItems = [];

      for (const cartItem of cart.items) {
        const product = cartItem.product as any;
        const itemTotal = product.price * cartItem.quantity;
        total += itemTotal;

        orderItems.push({
          product: product._id,
          name: product.name,
          price: product.price,
          quantity: cartItem.quantity,
        });
      }

      // Create order
      const order = await Order.create({
        user: req.user!._id,
        items: orderItems,
        total,
        shippingAddress: req.body.shippingAddress,
        paymentMethod: req.body.paymentMethod,
        paymentAccount: req.body.paymentAccount,
        status: 'pending',
      });

      // Clear cart
      cart.items = [];
      await cart.save();

      res.status(201).json({ order });
    } catch (error: any) {
      console.error('Create order error:', error);
      res.status(500).json({ message: 'Server error' });
    }
  }
);

// @route   GET /api/orders
// @desc    Get user's orders
// @access  Private
router.get('/', protect, async (req: AuthRequest, res) => {
  try {
    const orders = await Order.find({ user: req.user!._id })
      .populate('items.product')
      .sort({ createdAt: -1 });

    res.json({ orders });
  } catch (error: any) {
    console.error('Get orders error:', error);
    res.status(500).json({ message: 'Server error' });
  }
});

// @route   GET /api/orders/:id
// @desc    Get single order
// @access  Private
router.get('/:id', protect, async (req: AuthRequest, res) => {
  try {
    const order = await Order.findOne({
      _id: req.params.id,
      user: req.user!._id,
    }).populate('items.product');

    if (!order) {
      return res.status(404).json({ message: 'Order not found' });
    }

    res.json({ order });
  } catch (error: any) {
    console.error('Get order error:', error);
    res.status(500).json({ message: 'Server error' });
  }
});

export default router;

