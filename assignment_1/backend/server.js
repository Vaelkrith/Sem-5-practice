const express = require('express');
const cors = require('cors');
const fs = require('fs');
const path = require('path');

const app = express();
const PORT = 5000;

// Middleware
app.use(cors());
app.use(express.json());

// Path to users.json
const usersFilePath = path.join(__dirname, 'users.json');

// Helper function to read users from file
const readUsers = () => {
  try {
    const data = fs.readFileSync(usersFilePath, 'utf-8');
    return JSON.parse(data);
  } catch (error) {
    console.error('Error reading users file:', error);
    return [];
  }
};

// Helper function to write users to file
const writeUsers = (users) => {
  try {
    fs.writeFileSync(usersFilePath, JSON.stringify(users, null, 2));
    return true;
  } catch (error) {
    console.error('Error writing users file:', error);
    return false;
  }
};

// Route: Signup
app.post('/signup', (req, res) => {
  const { email, password, name } = req.body;

  // Validation
  if (!email || !password || !name) {
    return res.status(400).json({
      success: false,
      message: 'Please provide email, password, and name'
    });
  }

  // Read existing users
  let users = readUsers();

  // Check if user already exists
  const userExists = users.some(user => user.email === email);
  if (userExists) {
    return res.status(400).json({
      success: false,
      message: 'User already registered with this email'
    });
  }

  // Create new user
  const newUser = {
    id: users.length + 1,
    name,
    email,
    password,
    createdAt: new Date().toISOString()
  };

  // Add user to list
  users.push(newUser);

  // Save to file
  if (writeUsers(users)) {
    return res.status(201).json({
      success: true,
      message: 'User registered successfully',
      user: {
        id: newUser.id,
        name: newUser.name,
        email: newUser.email
      }
    });
  } else {
    return res.status(500).json({
      success: false,
      message: 'Error saving user data'
    });
  }
});

// Route: Login
app.post('/login', (req, res) => {
  const { email, password } = req.body;

  // Validation
  if (!email || !password) {
    return res.status(400).json({
      success: false,
      message: 'Please provide email and password'
    });
  }

  // Read users
  const users = readUsers();

  // Find user with matching email and password
  const user = users.find(u => u.email === email && u.password === password);

  if (!user) {
    return res.status(401).json({
      success: false,
      message: 'Invalid email or password'
    });
  }

  // Login successful
  return res.status(200).json({
    success: true,
    message: 'Login successful',
    user: {
      id: user.id,
      name: user.name,
      email: user.email
    }
  });
});

// Route: Get all users (for testing purposes)
app.get('/users', (req, res) => {
  const users = readUsers();
  res.status(200).json({
    success: true,
    users: users.map(u => ({
      id: u.id,
      name: u.name,
      email: u.email,
      createdAt: u.createdAt
    }))
  });
});

// Start server
app.listen(PORT, () => {
  console.log(`🔐 Gatekeeper Server running on http://localhost:${PORT}`);
  console.log(`📝 Signup endpoint: POST http://localhost:${PORT}/signup`);
  console.log(`🔓 Login endpoint: POST http://localhost:${PORT}/login`);
});
