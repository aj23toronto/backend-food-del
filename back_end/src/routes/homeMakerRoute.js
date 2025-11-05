import express from "express";
import HomeMaker from "../models/homeMakerModel.js";

const homeMakerRouter = express.Router();

homeMakerRouter.post("/login", async (req, res) => {
  console.log("LOGIN BODY RECEIVED:", req.body);

  const { email, password } = req.body;

  try {
    const homemaker = await HomeMaker.findOne({ email });

    if (!homemaker) {
      return res.json({ success: false, message: "Email not found" });
    }

    if (homemaker.password !== password) {
      return res.json({ success: false, message: "Incorrect password" });
    }

    // ✅ RETURN homemaker key (frontend expects **homemaker**, not **homeMaker**)
    return res.json({
      success: true,
      homemaker,
    });
  } catch (error) {
    console.log(error);
    res.json({ success: false, message: "Server error" });
  }
});

export default homeMakerRouter;
