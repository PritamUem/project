const User = require('../models/user');

// User Registration Handler
exports.registerUser = async (req, res) => {
  try {
    const { username, email, password } = req.body;

    // Check if user already exists
    const existingUser = await User.findOne({ email });
    if (existingUser) {
      return res.status(400).json({ message: 'Email already registered!' });
    }

    // Create new user instance
    const newUser = new User({
      username,
      email,
      password // Prod env-এ bcrypt দিয়ে hash করে নেওয়া ভালো
    });

    // Save to MongoDB
    await newUser.save();

    res.status(201).json({ 
      message: 'User registered successfully!',
      user: { id: newUser._id, username: newUser.username, email: newUser.email }
    });

  } catch (error) {
    console.error('Error in registerUser:', error);
    res.status(500).json({ message: 'Server error, please try again' });
  }
};