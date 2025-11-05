import mongoose from "mongoose";

const orderSchema = new mongoose.Schema(
  {
    userId: { type: mongoose.Schema.Types.ObjectId, ref: "User", required: true },
    homeMakerId: { type: mongoose.Schema.Types.ObjectId, ref: "HomeMaker", required: true },
    foodItems: [
      {
        foodId: { type: mongoose.Schema.Types.ObjectId, ref: "food", required: true },
        quantity: { type: Number, required: true }
      }
    ],
    totalAmount: { type: Number, required: true },

    status: {
      type: String,
      enum: ["placed", "accepted", "rejected", "prepared", "completed"],
      default: "placed",
    }
  },
  { timestamps: true }
);

const Order = mongoose.model("Order", orderSchema);
export default Order;
