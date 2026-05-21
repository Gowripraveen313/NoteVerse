const mongoose = require('mongoose');
require('dotenv').config({ path: './server/.env' });

async function checkUsers() {
  try {
    await mongoose.connect(process.env.MONGODB_URI);
    const User = mongoose.model('User', new mongoose.Schema({
      email: String,
      name: String
    }));
    const users = await User.find({}, 'email name');
    console.log('Users found:', JSON.stringify(users, null, 2));
    await mongoose.disconnect();
  } catch (err) {
    console.error('Error connecting to MongoDB:', err.message);
    process.exit(1);
  }
}

checkUsers();
