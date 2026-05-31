const UserModel = require("../models/userModel");

// 1. REGISTRATION LOGIC (Your Original Code)
const registerUser = async (req, res) => {
  try {
    const { name, email, password, phone, role } = req.body;

    if (!name || !email || !password) {
      return res.status(400).json({ message: "Please fill all required fields, mama!" });
    }

    const existingUser = await UserModel.findByEmail(email);
    if (existingUser) {
      return res.status(400).json({ message: "Email already registered!" });
    }

    await UserModel.create(name, email, password, phone, role);

    res.status(201).json({ 
      success: true, 
      message: "User registered successfully! 🎉" 
    });

  } catch (error) {
    console.error(error);
    res.status(500).json({ message: "Server error occurred", error: error.message });
  }
};

// 2. LOGIN LOGIC (New Code Added Here)
const loginUser = async (req, res) => {
  try {
    const { email, password } = req.body;

    // Check if user filled both email and password
    if (!email || !password) {
      return res.status(400).json({ message: "Please provide both email and password, mama!" });
    }

    // Check if the email exists in the database
    const user = await UserModel.findByEmail(email);
    if (!user) {
      return res.status(401).json({ message: "Invalid email or password!" });
    }

    // Check if the password matches what's in the database
    if (user.password !== password) {
      return res.status(401).json({ message: "Invalid email or password!" });
    }

    // If everything matches perfectly, send success
    res.status(200).json({
      success: true,
      message: "Login successful! Welcome back, mama! 🎉",
      user: {
        id: user.id,
        name: user.name,
        email: user.email,
        role: user.role
      }
    });

  } catch (error) {
    console.error(error);
    res.status(500).json({ message: "Server error occurred during login", error: error.message });
  }
};

// 3. EXPORT BOTH FUNCTIONS (Crucial Step!)
module.exports = { registerUser, loginUser };