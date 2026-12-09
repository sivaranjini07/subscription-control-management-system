
const User = require('../models/User');
const Admin = require('../models/Admin');

const bcrypt = require('bcryptjs');
const jwt = require('jsonwebtoken');

// Generate JWT token
const generateToken = (id, role) => {
  return jwt.sign(
    { id: id.toString(), role },
    process.env.JWT_SECRET,
    { expiresIn: '1d' }
  );
};

// USER REGISTER
const registerUser = async ({ name, email, password }) => {
  const normalizedEmail = email.trim().toLowerCase();

  const existingUser = await User.findOne({
    email: normalizedEmail
  });

  if (existingUser) {
    throw new Error('User already exists');
  }

  const hashedPassword = await bcrypt.hash(password, 10);

  const user = await User.create({
    name,
    email: normalizedEmail,
    password: hashedPassword,
    role: 'USER'
  });

  return {
    message: 'User registered successfully',
    token: generateToken(user._id, 'USER')
  };
};

// USER LOGIN
const loginUser = async ({ email, password }) => {
  const user = await User.findOne({
    email: email.trim().toLowerCase()
  });

  if (!user || !user.active) {
    throw new Error('Invalid credentials or inactive account');
  }

  const isMatch = await bcrypt.compare(password, user.password);

  if (!isMatch) {
    throw new Error('Invalid credentials');
  }

  return {
    message: 'User login successful',
    token: generateToken(user._id, 'USER')
  };
};

// ADMIN REGISTER
const registerAdmin = async ({ name, email, password }) => {
  const normalizedEmail = email.trim().toLowerCase();

  const existingAdmin = await Admin.findOne({
    email: normalizedEmail
  });

  if (existingAdmin) {
    throw new Error('Admin already exists');
  }

  const hashedPassword = await bcrypt.hash(password, 10);

  const admin = await Admin.create({
    name,
    email: normalizedEmail,
    password: hashedPassword
  });

  return {
    message: 'Admin registered successfully',
    token: generateToken(admin._id, 'ADMIN')
  };
};

// ADMIN LOGIN
const loginAdmin = async ({ email, password }) => {
  const admin = await Admin.findOne({
    email: email.trim().toLowerCase()
  });

  if (!admin || !admin.active) {
    throw new Error('Invalid credentials or inactive account');
  }

  const isMatch = await bcrypt.compare(password, admin.password);

  if (!isMatch) {
    throw new Error('Invalid credentials');
  }

  return {
    message: 'Admin login successful',
    token: generateToken(admin._id, 'ADMIN')
  };
};

module.exports = {
  registerUser,
  loginUser,
  registerAdmin,
  loginAdmin
};
