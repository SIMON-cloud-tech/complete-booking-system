// routes/reminders.js
const express = require('express');
const fs = require('fs');
const path = require('path');
const router = express.Router();

// Path to your bookings file
const bookingsPath = path.join(__dirname, '../data/bookings.json');

// ✅ GET reminders — derived from bookings.json
router.get('/', (req, res) => {
  try {
    if (!fs.existsSync(bookingsPath)) {
      return res.status(404).json({ message: 'Bookings file not found.' });
    }

    const bookings = JSON.parse(fs.readFileSync(bookingsPath, 'utf8'));
    if (!Array.isArray(bookings)) {
      return res.status(400).json({ message: 'Invalid bookings data format.' });
    }

    // Filter to only upcoming reminders (example logic)
    const now = new Date();
    const reminders = bookings.filter(b => {
      if (!b.time) return false;
      const bookingTime = new Date(b.time);
      return bookingTime >= now; // only future or same-day bookings
    });

    res.json(reminders);
  } catch (err) {
    console.error('❌ Error loading reminders:', err);
    res.status(500).json({ message: 'Server error fetching reminders.' });
  }
});

module.exports = router;
