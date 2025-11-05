import express from "express";
import cors from "cors";
import { connectDB } from "./config/db.js";
import foodRouter from "./src/routes/foodRoute.js";
import userRouter from "./src/routes/userRoute.js";
import cartRouter from "./src/routes/cartRoute.js";
import deliverypartnerRouter from "./src/routes/deliveryPartnerRoute.js";
import "dotenv/config";
import homeMakerRouter from "./src/routes/homeMakerRoute.js";
import orderRouter from "./src/routes/orderRoute.js";



const app = express();
const port = process.env.PORT || 4000;

// Middleware
app.use(express.json());
app.use(cors());

// Database connection
connectDB();

// API routes
app.use("/api/food", foodRouter);
app.use("/images", express.static("uploads"));
app.use("/api/user", userRouter);
app.use("/api/cart", cartRouter);
app.use("/api/delivery", deliverypartnerRouter);
app.use("/api/homemaker", homeMakerRouter);
app.use("/api/order", orderRouter);

// Root route
app.get("/", (req, res) => {
  res.send("API Working ✅");
});

// Start server
app.listen(port, () => {
  console.log(`🚀 Server started on http://localhost:${port}`);
});
