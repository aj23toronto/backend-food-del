import express from "express";
import Order from "../models/orderModel.js";

const orderRouter = express.Router();

/**
 * ✅ Place Order (Student to HomeMaker)
 */
orderRouter.post("/place", async (req, res) => {
  try {
    const { userId, homeMakerId, foodItems, totalAmount } = req.body;

    if (!userId || !homeMakerId || !foodItems || foodItems.length === 0) {
      return res.json({ success: false, message: "Invalid order data" });
    }

    const newOrder = new Order({
      userId,
      homeMakerId,
      foodItems,
      totalAmount,
      status: "placed",
    });

    await newOrder.save();

    res.json({ success: true, message: "Order placed successfully ✅" });
  } catch (error) {
    console.log(error);
    res.json({ success: false, message: "Order failed ❌" });
  }
});

/**
 * ✅ Get Orders assigned to HomeMaker
 */
orderRouter.get("/list/:homeMakerId", async (req, res) => {
  try {
    const orders = await Order.find({ homeMakerId: req.params.homeMakerId })
      .populate("foodItems.foodId")
      .populate("userId") // 👈 To show student info like email
      .sort({ createdAt: -1 });

    res.json({ success: true, data: orders });
  } catch (error) {
    console.log(error);
    res.json({ success: false, message: "Error fetching orders" });
  }
});

/**
 * ✅ Update Order Status (accept/reject/prepare/complete)
 */
orderRouter.post("/update-status", async (req, res) => {
  try {
    const { orderId, status } = req.body;

    await Order.findByIdAndUpdate(orderId, { status });

    res.json({ success: true, message: "Order status updated ✅" });
  } catch (error) {
    console.log(error);
    res.json({ success: false, message: "Error updating order status" });
  }
});

export default orderRouter;
