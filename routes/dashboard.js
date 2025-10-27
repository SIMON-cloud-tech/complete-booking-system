const express = require('express');
const fs = require('fs');
const path = require('path');

const router = express.Router();
const bookingsPath = path.join(__dirname, '../data/bookings.json');

router.get('/api/bookings', (req, res) => {
  fs.readFile(bookingsPath, 'utf8', (err, data) => {
    if (err) {
      console.error('❌ Failed to read bookings:', err);
      return res.status(500).json({ message: 'Failed to load bookings.' });
    }
    try {
      const bookings = JSON.parse(data);
      res.json(bookings);
    } catch (parseErr) {
      console.error('❌ JSON parse error:', parseErr);
      res.status(500).json({ message: 'Corrupted bookings file.' });
    }
  });
});

module.exports = router;