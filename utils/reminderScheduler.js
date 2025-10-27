const fs = require('fs');
const path = require('path');

const configPath = path.join(__dirname, '../config/reminder.json');

function getReminderDelay() {
  try {
    const config = JSON.parse(fs.readFileSync(configPath, 'utf8'));
    return (config.delayMinutes || 10) * 60 * 1000;
  } catch (err) {
    console.error('⚠️ Failed to read reminder config. Using default 10 min.', err);
    return 10 * 60 * 1000;
  }
}

function scheduleReminder(booking) {
  const delay = getReminderDelay();
  setTimeout(() => {
    console.log(`⏰ Reminder: Booking for ${booking.name} at ${booking.time} (${booking.service})`);
  }, delay);
}

module.exports = { scheduleReminder };