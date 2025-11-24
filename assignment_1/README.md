# Gatekeeper App - Code Academy Student Portal

## 📋 Overview

This is a complete authentication system for Code Academy students. It consists of:
- **Backend**: Node.js + Express server for handling signup, login, and user management
- **Frontend**: React application with a beautiful, responsive UI

## 📁 Project Structure

```
assignment_1/
├── backend/
│   ├── server.js          # Express server
│   ├── users.json         # User data storage
│   └── package.json       # Backend dependencies
└── frontend/
    ├── public/
    │   └── index.html     # Main HTML file
    ├── src/
    │   ├── App.js         # Main app component
    │   ├── App.css        # App styles
    │   ├── index.js       # Entry point
    │   ├── index.css      # Global styles
    │   └── components/
    │       ├── Login.js     # Login component
    │       ├── Login.css    # Login styles
    │       ├── Signup.js    # Signup component
    │       ├── Signup.css   # Signup styles
    │       ├── Dashboard.js # Dashboard component
    │       └── Dashboard.css # Dashboard styles
    └── package.json       # Frontend dependencies
```

## 🚀 Features

### Part 1: Node.js Backend

✅ **Signup Endpoint** (`POST /signup`)
- Accepts name, email, and password
- Validates user input
- Prevents duplicate email registrations
- Stores user data in `users.json`
- Returns user info and success message

✅ **Login Endpoint** (`POST /login`)
- Validates email and password
- Checks against stored users
- Returns user info on success
- Returns error message for invalid credentials

✅ **Get All Users** (`GET /users`)
- Retrieves all registered students
- Used for displaying student list

### Part 2: React Frontend

✅ **Beautiful UI Design**
- Gradient background with modern styling
- Responsive design for mobile and desktop
- Smooth animations and transitions
- User-friendly forms with validation

✅ **Login Page**
- Email and password input fields
- Real-time error/success messages
- Loading state during submission
- Link to signup page

✅ **Signup Page**
- Name, email, password fields
- Password confirmation validation
- Minimum password length requirement
- Success feedback before redirect

✅ **Dashboard**
- Displays logged-in user information
- Shows all registered students
- Logout functionality
- Responsive grid layout

## 🛠️ Setup Instructions

### Backend Setup

1. **Navigate to backend directory:**
   ```bash
   cd /workspaces/Sem-5-practice/assignment_1/backend
   ```

2. **Install dependencies:**
   ```bash
   npm install
   ```

3. **Start the server:**
   ```bash
   npm start
   ```
   
   The server will run on `http://localhost:5000`

### Frontend Setup

1. **Open a new terminal and navigate to frontend directory:**
   ```bash
   cd /workspaces/Sem-5-practice/assignment_1/frontend
   ```

2. **Install dependencies:**
   ```bash
   npm install
   ```

3. **Start the React app:**
   ```bash
   npm start
   ```
   
   The app will open at `http://localhost:3000`

## 📝 API Endpoints

### 1. Signup
**Endpoint:** `POST http://localhost:5000/signup`

**Request Body:**
```json
{
  "name": "John Doe",
  "email": "john@example.com",
  "password": "password123"
}
```

**Success Response (201):**
```json
{
  "success": true,
  "message": "User registered successfully",
  "user": {
    "id": 1,
    "name": "John Doe",
    "email": "john@example.com"
  }
}
```

**Error Response (400):**
```json
{
  "success": false,
  "message": "User already registered with this email"
}
```

### 2. Login
**Endpoint:** `POST http://localhost:5000/login`

**Request Body:**
```json
{
  "email": "john@example.com",
  "password": "password123"
}
```

**Success Response (200):**
```json
{
  "success": true,
  "message": "Login successful",
  "user": {
    "id": 1,
    "name": "John Doe",
    "email": "john@example.com"
  }
}
```

**Error Response (401):**
```json
{
  "success": false,
  "message": "Invalid email or password"
}
```

### 3. Get All Users
**Endpoint:** `GET http://localhost:5000/users`

**Success Response (200):**
```json
{
  "success": true,
  "users": [
    {
      "id": 1,
      "name": "John Doe",
      "email": "john@example.com",
      "createdAt": "2025-11-24T10:30:00.000Z"
    }
  ]
}
```

## 💾 Data Storage

Users are stored in `backend/users.json` with the following structure:
```json
[
  {
    "id": 1,
    "name": "John Doe",
    "email": "john@example.com",
    "password": "password123",
    "createdAt": "2025-11-24T10:30:00.000Z"
  }
]
```

## 🎨 UI Features

### Color Scheme
- Primary Gradient: `#667eea` to `#764ba2` (Purple/Blue)
- Background: Light white with subtle shadows
- Success: Green (#3c3)
- Error: Red (#c33)

### Responsive Design
- Mobile-first approach
- Adapts to screens below 600px
- Touch-friendly buttons and inputs

## 🧪 Testing the Application

1. **Test Signup:**
   - Enter name, email, and password
   - Try signing up with the same email twice (should fail)
   - Successful signup redirects to login

2. **Test Login:**
   - Use credentials from signup
   - Wrong password should show error
   - Successful login shows dashboard

3. **Test Dashboard:**
   - View your profile information
   - See all registered students
   - Click logout to return to login

## ⚠️ Important Notes

- **Backend must be running** on port 5000 before starting the frontend
- **CORS is enabled** for communication between frontend and backend
- Passwords are stored in **plain text** (for educational purposes only - never do this in production!)
- Users are stored in a **JSON file** (not a database - suitable for learning)

## 🔐 Security Considerations for Production

For a production application, you should:
- Hash passwords using bcrypt or similar
- Use a real database (MongoDB, PostgreSQL, etc.)
- Implement JWT tokens for authentication
- Add HTTPS/SSL encryption
- Implement rate limiting
- Add input validation and sanitization
- Use environment variables for configuration

## 📱 Browser Compatibility

- Chrome ✅
- Firefox ✅
- Safari ✅
- Edge ✅

## 🎯 Assignment Completion

✅ **Part 1 - Node.js Backend:**
- Created Express server with signup and login endpoints
- Implemented user storage using users.json
- Added validation and error handling

✅ **Part 2 - React Frontend:**
- Created React application with modern UI
- Implemented signup and login forms
- Integrated with Node.js endpoints
- Added dashboard to display user information
- Implemented responsive design with beautiful styling

---

**Created for Code Academy - Semester 5 Practice**
