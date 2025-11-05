import express from 'express';
import {
  addToCart,
  removeFromCart,
  getCart,
  clearCart
} from '../controllers/cartController.js';
import authMiddleware from '../middlewares/auth.js';

const cartRouter = express.Router();

// 🛒 Add an item to the user's cart
cartRouter.post('/add',authMiddleware,addToCart);

// ❌ Remove an item from the user's cart
cartRouter.post('/remove', authMiddleware,removeFromCart);

// 📦 Get all items in a user's cart
cartRouter.get('get',authMiddleware, getCart);

// 🧹 Clear the user's cart (after order placed)
cartRouter.post('/clear',authMiddleware, clearCart);

export default cartRouter;
