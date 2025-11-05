import userModel from '../models/userModel.js';
import foodModel from '../models/foodModel.js';

// 🛒 Add item to cart
const addToCart = async (req, res) => {
  try {
    const userId = req.userId;
    const { itemId } = req.body;

    const userData = await userModel.findById(userId);
    if (!userData) {
      return res.status(404).json({ success: false, message: 'User not found' });
    }

    // Initialize cartData if it's null or not an object
    if (typeof userData.cartData !== 'object' || userData.cartData === null) {
      userData.cartData = {};
    }

    // Increase quantity if item exists, else set to 1
    if (userData.cartData[itemId]) {
      userData.cartData[itemId] += 1;
    } else {
      userData.cartData[itemId] = 1;
    }

    userData.markModified('cartData');
    await userData.save();

    res.json({ success: true, message: 'Item added to cart', cart: userData.cartData });
  } catch (err) {
    console.error(err);
    res.status(500).json({ success: false, message: 'Server error' });
  }
};

// ❌ Remove item from cart
const removeFromCart = async (req, res) => {
  try {
    const userId = req.userId;
    const { itemId } = req.body;

    const user = await userModel.findById(userId);
    if (!user) {
      return res.status(404).json({ success: false, message: 'User not found' });
    }

    if (user.cartData && user.cartData[itemId]) {
      if (user.cartData[itemId] > 1) {
        user.cartData[itemId] -= 1;
      } else {
        delete user.cartData[itemId];
      }
      user.markModified('cartData');
      await user.save();
    }

    res.json({ success: true, message: 'Item removed from cart', cart: user.cartData });
  } catch (err) {
    console.error(err);
    res.status(500).json({ success: false, message: 'Server error' });
  }
};

// 📦 Get user's cart
const getCart = async (req, res) => {
  try {
    const userId = req.userId;
    const user = await userModel.findById(userId);

    if (!user) {
      return res.status(404).json({ success: false, message: 'User not found' });
    }

    const cartItems = await Promise.all(
      Object.keys(user.cartData || {}).map(async (id) => {
        const item = await foodModel.findById(id);
        return { item, quantity: user.cartData[id] };
      })
    );

    res.json({ success: true, cart: cartItems });
  } catch (err) {
    console.error(err);
    res.status(500).json({ success: false, message: 'Server error' });
  }
};

// 🧹 Clear cart
const clearCart = async (req, res) => {
  try {
    const userId = req.userId;
    const user = await userModel.findById(userId);

    if (!user) {
      return res.status(404).json({ success: false, message: 'User not found' });
    }

    user.cartData = {};
    await user.save();

    res.json({ success: true, message: 'Cart cleared' });
  } catch (err) {
    console.error(err);
    res.status(500).json({ success: false, message: 'Server error' });
  }
};

export { addToCart, removeFromCart, getCart, clearCart };
