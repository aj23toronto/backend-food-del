import mongoose from "mongoose";

const homeMakerSchema = new mongoose.Schema({
  name: { type: String, required: true },
  email: { type: String, required: true, unique: true },
  password: { type: String, required: true },
});

const HomeMaker = mongoose.model("HomeMaker", homeMakerSchema);
export default HomeMaker;
