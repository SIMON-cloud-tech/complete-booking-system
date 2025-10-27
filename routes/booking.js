const express = require('express');
const fs = require('fs');
const path = require('path');
const { sendMessage } = require('../utils/sendMessage');
const { scheduleReminder } = require('../utils/reminderScheduler');

const router = express.Router();
const bookingsPath = path.join(__dirname, '../data/bookings.json');

// Load existing bookings
const getBookings = () => {
  return new Promise((resolve, reject) => {
    fs.readFile(bookingsPath, 'utf8', (err, data) => {
      if (err) return reject(err);
      try {
        resolve(JSON.parse(data || '[]'));
      } catch (parseErr) {
        reject(parseErr);
      }
    });
  });
};

// Save a new booking
const saveBooking = (bookings) => {
  return new Promise((resolve, reject) => {
    fs.writeFile(bookingsPath, JSON.stringify(bookings, null, 2), err => {
      if (err) return reject(err);
      resolve();
    });
  });
};

router.post('/book', async (req, res) => {
  const { name, service, time, clientPhone } = req.body;

  if (!name || !service || !time || !clientPhone) {
    return res.status(400).json({ message: 'All fields are required.' });
  }

  try {
    const bookings = await getBookings();

    // ✅ Check for duplicates (same name + service + time)
    const duplicate = bookings.find(
      b =>
        b.name.toLowerCase() === name.toLowerCase() &&
        b.service.toLowerCase() === service.toLowerCase() &&
        b.time === time
    );

    if (duplicate) {
      console.log('⚠️ Duplicate booking attempt detected:', duplicate);
      return res.status(409).json({
        message: `You already have a ${service} booked at ${time}. Please choose another time.`,
      });
    }

    // Save new booking
    const newBooking = {
      name,
      service,
      time,
      clientPhone,
      date: new Date().toISOString(),
    };
    bookings.push(newBooking);
    await saveBooking(bookings);

    // Send simulated messages + reminders
    sendMessage('client', newBooking);
    sendMessage('business', newBooking);
    scheduleReminder(newBooking);

    res.json({ message: 'Booking successful!' });
  } catch (error) {
    console.error('❌ Booking failed:', error);
    res.status(500).json({ message: 'Internal server error.' });
  }
});

module.exports = router;
