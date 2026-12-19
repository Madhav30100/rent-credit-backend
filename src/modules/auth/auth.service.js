const User = require('./auth.model'); 
const bcrypt = require('bcryptjs');
const jwt = require('jsonwebtoken');

const registerUser = async (userData) => {
  const { fullName, mobileNumber, email, password, role: requestedRole } = userData;

  const normalizedRole = typeof requestedRole === 'string'
  ? requestedRole.toLowerCase()
  :'';

  const role = ['tenant', 'landlord'].includes(normalizedRole) ? normalizedRole: 'tenant';

  const existingUser = await User.findOne({ mobileNumber });
  if (existingUser) {
    throw new Error("User with this mobile number already exists");
  }

  const salt = await bcrypt.genSalt(10);
  const hashedPassword = await bcrypt.hash(password, salt);

  const newUser = await User.create({
    fullName,
    mobileNumber,
    email,
    password: hashedPassword,
    role
  });

  return newUser;
};

// LOGIN LOGIC
const loginUser = async (mobileNumber, password) => {
  //Check if user exists
  const user = await User.findOne({ mobileNumber });
  if(!user) {
    throw new Error("Invalid mobile number or password");
  }

  //Check if password matches the hashed one in DB
  const isMatch = await bcrypt.compare(password, user.password);
  if(!isMatch) {
    throw new Error("Invalid mobile number or password");
  }

  // Generate JWT Token (The VIP Pass)
  const token = jwt.sign(
    {id: user._id, role: user.role },
    process.env.JWT_ACCESS_SECRET,
    { expiresIn: '1d'}
  );
  
  return { user,token };
}

// 3.EXPORT BOTH FUNCTIONS
module.exports = { registerUser, loginUser };