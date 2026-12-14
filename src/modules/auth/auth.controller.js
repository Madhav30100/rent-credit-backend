const authService = require('./auth.service');

// Handle Registration
const handleRegister = async (req, res) => {
  try {
    const newUser = await authService.registerUser(req.body);
    
    res.status(201).json({
      message: "User registered successfully!",
      userId: newUser._id
    });
  } catch (error) {
    res.status(400).json({ error: error.message });
  }
};

// Handle Login
const handleLogin = async (req, res) => {
  try{
    const { mobileNumber, password } = req.body;
    const { user, token } = await authService.loginUser(mobileNumber, password);

    res.status(200).json({
      message: "Login successful",
      token: token, // Send the JWT to the client
      user: {
        id: user._id,
        fullName: user.fullName,
        role: user.role
      }
    });
  } catch (error) {
    res.status(401).json({ error: error.message });
  }
};

module.exports = {handleRegister, handleLogin}