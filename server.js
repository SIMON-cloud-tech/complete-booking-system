/**
 * SERVER.JS — Entry Point for Online Booking System
 * - Runs Express server with clean modularity
 */

const express = require('express');
const cors = require('cors');
const path = require('path');

const app = express();

// Middleware 
app.use(cors());
app.use(express.json());
app.use(express.static(path.join(__dirname, 'public')));

//  Modular Routes
const settingsRoutes = require('./routes/settings');
const bookingRoutes = require('./routes/booking');
const dashboardRoutes = require('./routes/dashboard');
const authRoutes = require('./routes/auth'); // WhatsApp OTP routes
const remindersRoutes = require('./routes/reminders');

app.use('/', bookingRoutes);
app.use('/', dashboardRoutes);
app.use('/', authRoutes);
app.use('/', settingsRoutes);
app.use('/api/reminders', remindersRoutes);


//Serve Frontend Pages 

// Booking form page (default)
app.get('/', (req, res) => {
  res.sendFile(path.join(__dirname, 'public', 'index.html'));
});

// Dashboard page (only accessible after valid OTP)
app.get('/dashboard', (req, res) => {
  res.sendFile(path.join(__dirname, 'public', 'dashboard.html'));
});

// 404 Fallback
app.use((req, res) => {
  res.status(404).json({ message: 'Route not found' });
});

// Start Server 
const PORT = process.env.PORT || 5000;
app.listen(PORT, () => {
  console.log(`Booking System server running on http://localhost:${PORT}`);
});
