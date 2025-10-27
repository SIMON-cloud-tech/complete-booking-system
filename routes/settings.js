/**
 * routes/settings.js
 * Handles WhatsApp number update workflow:
 *  - GET /api/manager
 *  - POST /api/generate-update-code
 *  - POST /api/verify-update-code
 */

const express = require('express');
const fs = require('fs');
const path = require('path');

const router = express.Router();

// Paths
const managerPath = path.join(__dirname, '../data/manager.json');
const codesPath = path.join(__dirname, '../data/codes-update.json');

// Utility functions
const readJSON = (filePath, fallback = {}) => {
  try {
    if (!fs.existsSync(filePath)) return fallback;
    const data = fs.readFileSync(filePath, 'utf8');
    return JSON.parse(data || '{}');
  } catch {
    return fallback;
  }
};

const writeJSON = (filePath, data) => {
  fs.writeFileSync(filePath, JSON.stringify(data, null, 2));
};

// Helper: generate 6-digit random code
const generateCode = () => Math.floor(100000 + Math.random() * 900000).toString();

// Helper: generate WhatsApp link
const createWhatsAppLink = (phone, message) =>
  `https://wa.me/${phone}?text=${encodeURIComponent(message)}`;

// ====================================
// GET CURRENT MANAGER NUMBER
// ====================================
router.get('/api/manager', (req, res) => {
  try {
    const manager = readJSON(managerPath, { number: 'Not set' });
    res.json(manager);
  } catch (err) {
    console.error('❌ Failed to read manager.json:', err);
    res.status(500).json({ message: 'Error reading manager data.' });
  }
});

// ====================================
// GENERATE UPDATE CODE
// ====================================
router.post('/api/generate-update-code', (req, res) => {
  try {
    const { newNumber } = req.body;
    if (!newNumber) {
      return res.status(400).json({ message: 'New number required.' });
    }

    const manager = readJSON(managerPath);
    if (!manager.number) {
      return res.status(400).json({ message: 'Manager number not set.' });
    }

    // Generate and store the code
    const code = generateCode();
    const expiry = Date.now() + 3 * 60 * 1000; // 3 minutes
    writeJSON(codesPath, { code, expiry, newNumber });

    // Create WhatsApp prefilled link
    const message = `Verification code to update your WhatsApp number: ${code}. Valid for 3 minutes.`;
    const whatsappLink = createWhatsAppLink(manager.number, message);

    console.log('✅ Update code generated:', code);
    res.json({ whatsappLink, message: 'Code generated successfully.' });
  } catch (err) {
    console.error('❌ Error generating update code:', err);
    res.status(500).json({ message: 'Internal server error.' });
  }
});

// ====================================
// VERIFY UPDATE CODE AND APPLY CHANGE
// ====================================
router.post('/api/verify-update-code', (req, res) => {
  try {
    const { code, newNumber } = req.body;
    if (!code || !newNumber) {
      return res.status(400).json({ message: 'Code and number are required.' });
    }

    const stored = readJSON(codesPath);
    if (!stored.code) {
      return res.status(400).json({ message: 'No active code found.' });
    }

    if (Date.now() > stored.expiry) {
      return res.status(410).json({ message: 'Code expired. Please try again.' });
    }

    if (stored.code !== code) {
      return res.status(401).json({ message: 'Invalid verification code.' });
    }

    // ✅ Update manager.json
    writeJSON(managerPath, { number: newNumber });

    // Delete code file after success
    fs.unlinkSync(codesPath);

    console.log('✅ Manager number updated successfully:', newNumber);
    res.json({ message: 'WhatsApp number updated successfully.' });
  } catch (err) {
    console.error('❌ Error verifying code:', err);
    res.status(500).json({ message: 'Internal server error.' });
  }
});

module.exports = router;
