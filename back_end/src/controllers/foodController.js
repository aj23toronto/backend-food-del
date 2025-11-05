import { privateDecrypt } from 'crypto';
import foodModel from '../models/foodModel.js';
import fs from 'fs';

const addFood = async (req, res) => {
  try {
    if (!req.file) return res.json({ success: false, message: "Image missing" });

    const food = new foodModel({
      name: req.body.name,
      description: req.body.description,
      price: req.body.price,
      category: req.body.category,
      image: `/images/${req.file.filename}`,
      homeMakerId: req.body.homeMakerId,  // ✅ required field
    });

    await food.save();
    res.json({ success: true, message: "Food Added", food });
  } catch (error) {
    console.log(error);
    res.json({ success: false, message: "DB Error" });
  }
};



async function updateFood(req, res) {
  const id = req.params.id;
  const updates = req.body;
  const item = await FoodItem.findById(id);
  if (!item) return res.status(404).json({ message: 'Food not found' });

  // if vendor, ensure owns
  if (req.user.role === 'vendor' && String(item.vendor) !== String(req.user._id)) {
    return res.status(403).json({ message: 'Not allowed' });
  }

  Object.assign(item, updates);
  await item.save();
  res.json(item);
}

const removeFood=async(req, res) =>{
  
  
  try {
    
    const food=await foodModel.findById(req.body.id);
    fs.unlink(`uploads/${food.image}`,()=>{});
    await foodModel.findByIdAndDelete(req.body.id);
    res.json({success:true,message:"Food Removed"})
  } catch (error) {
    console.log(error)
    res.json({success:false,message:"Error"})
    
  }
}
const listFood=async(req, res) =>{
  
  
  try {
    
    const foods=await foodModel.find({});
    res.json({success:true,data:foods})
  } catch (error) {
    console.log(error)
    res.json({success:false,message:"Error"})
    
  }
}

async function getFood(req, res) {
  const item = await FoodItem.findById(req.params.id).populate('vendor','name email');
  if (!item) return res.status(404).json({ message: 'Not found' });
  res.json(item);
}

export {addFood,listFood,removeFood}