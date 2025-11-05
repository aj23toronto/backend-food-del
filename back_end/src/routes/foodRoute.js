import express from "express";
import multer from "multer"
// const router = express.Router();
// const { auth, permitRoles } = require('../middlewares/auth.middleware');
import { addFood ,listFood,removeFood} from "../controllers/foodController.js";

// public
const foodRouter = express.Router();
// image storage engine
const storage =multer.diskStorage({
    destination:"uploads",
    filename:(req,file,cb)=>{
        return cb(null,`${Date.now()}${file.originalname}`)

    }
})
const upload=multer({storage:storage})

foodRouter.post("/add",upload.single("image"),addFood)
foodRouter.get("/list",listFood)
foodRouter.post("/remove",removeFood);
// ✅ Fetch food of a particular HomeMaker
foodRouter.get("/homemaker/:id", async (req, res) => {
  try {
    const food = await foodModel.find({ homeMakerId: req.params.id });
    res.json({ success: true, data: food });
  } catch (error) {
    res.json({ success: false, message: "Error fetching food" });
  }
});


export default foodRouter;
