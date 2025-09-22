// server/server.js
const express = require('express');
const mongoose = require('mongoose');
const cors = require('cors');
require('dotenv').config();

// Initialize app FIRST
const app = express();

// Middleware setup
app.use(cors());
app.use(express.json());

// Route imports
const authRoutes = require('./routes/authRoutes');
const employeeLeaveRoutes = require('./routes/employeeLeaveRoutes');
const hrLeaveRoutes = require('./routes/hrLeaveRoutes');
const feedbackRoutes = require('./routes/feedback');

// Use routes AFTER app is initialized
app.use('/api/auth', authRoutes);
app.use('/api/hr', require('./routes/hrRoutes'));
app.use('/api/leave', employeeLeaveRoutes);
app.use('/api/hrs', hrLeaveRoutes);
app.use('/api/feedback', feedbackRoutes);  // ✅ Moved this below app initialization

// Connect to MongoDB
mongoose.connect(process.env.MONGO_URI, {
  useNewUrlParser: true,
  useUnifiedTopology: true
}).then(() => {
  console.log("MongoDB connected");
  app.listen(5000, () => console.log("Server running on port 5000"));
}).catch(err => console.log(err));
