// backend/src/routes/deliveryPartnerRoute.js
import express from "express";
import DeliveryPartner from "../models/deliveryPartnerModel.js";

const deliveryPartnerRouter = express.Router();

// LOGIN ROUTE
deliveryPartnerRouter.post("/login", async (req, res) => {
  const { email, password } = req.body;

  try {
    const partner = await DeliveryPartner.findOne({ email });

    if (!partner) {
      return res.status(401).json({ success: false, message: "Invalid email or password" });
    }

    // since password is plain
    if (partner.password !== password) {
      return res.status(401).json({ success: false, message: "Invalid email or password" });
    }

    res.json({ success: true, message: "Login successful", partner });
  } catch (error) {
    res.status(500).json({ success: false, message: "Server error", error });
  }
});

export default deliveryPartnerRouter;
