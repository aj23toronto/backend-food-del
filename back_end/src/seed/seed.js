require('dotenv').config();
const mongoose = require('mongoose');
const bcrypt = require('bcryptjs');
const User = require('../models/User');
const FoodItem = require('../models/FoodItem');

const MONGO = process.env.MONGO_URI || 'mongodb://localhost:27017/thapar_food';
const SALT = parseInt(process.env.SALT_ROUNDS || '10', 10);

async function run() {
  await mongoose.connect(MONGO);

  await User.deleteMany({});
  await FoodItem.deleteMany({});

  const admin = new User({
    name: 'Admin',
    email: 'admin@thapar.edu',
    password: await bcrypt.hash('admin123', SALT),
    role: 'admin'
  });
  const vendor = new User({
    name: 'Canteen A',
    email: 'vendor@thapar.edu',
    password: await bcrypt.hash('vendor123', SALT),
    role: 'vendor'
  });
  const student = new User({
    name: 'Student One',
    email: 'student@thapar.edu',
    password: await bcrypt.hash('student123', SALT),
    role: 'student'
  });

  await admin.save();
  await vendor.save();
  await student.save();

  const foods = [
    { name: 'Maggi', description: 'Masala Maggi', price: 30, vendor: vendor._id, category: 'Snacks' },
    { name: 'Veg Thali', description: 'Roti, Dal, Sabzi', price: 70, vendor: vendor._id, category: 'Meals' },
    { name: 'Cold Coffee', description: 'Iced coffee', price: 40, vendor: vendor._id, category: 'Beverages' }
  ];

  for (const f of foods) {
    const fi = new FoodItem(f);
    await fi.save();
  }

  console.log('Seed done. Admin: admin@thapar.edu / admin123, vendor: vendor@thapar.edu / vendor123, student: student@thapar.edu / student123');
  process.exit(0);
}

run().catch(err => { console.error(err); process.exit(1); });
