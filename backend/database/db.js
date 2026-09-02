const mongoose = require('mongoose');

const connectDB = async () => {
  try {
    await mongoose.connect(process.env.MONGO_URI, { family: 4 });
    console.log("Database connected successfully!");
  } catch (error) {
    console.log("Connection failed:", error.message);
  }
};

module.exports = connectDB;