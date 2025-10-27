/**
 * routes/auth.js
 * Handles OTP code generation + verification via WhatsApp
 */

const express = require('express');
const { generateOTP, verifyOTP } = require('../utils/otpManager');
const router = express.Router();

// ⚙️ REPLACE THIS WITH YOUR MANAGER'S PHONE NUMBER (IN INTERNATIONAL FORMAT, NO +)
const MANAGER_NUMBER = '254712345678'; // Example: Kenya format

router.get('/generate-code', (req, res) => {
  try {
    const code = generateOTP();

    // WhatsApp prefilled message link
    const waLink = `https://wa.me/${MANAGER_NUMBER}?text=Dashboard%20Access%20Code:%20${code}`;

    console.log(`🔐 Generated OTP: ${code} (valid for 3 min)`);

    res.json({ waLink });
  } catch (err) {
    console.error('❌ Error generating OTP:', err);
    res.status(500).json({ message: 'Failed to generate code' });
  }
});

router.post('/verify-code', (req, res) => {
  const { code } = req.body;
  const ok = verifyOTP(code);
  if (ok) res.json({ valid: true });
  else res.status(401).json({ valid: false, message: 'Invalid or expired code' });
});

module.exports = router;
