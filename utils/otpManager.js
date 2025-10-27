/**
 * utils/otpManager.js
 * Handles OTP generation, hashing, saving to JSON, and one-time deletion
 */

const fs = require('fs');
const path = require('path');
const crypto = require('crypto');

const codesPath = path.join(__dirname, '../data/codes.json');
let currentOTP = null;

// 🧩 Ensure codes.json exists
if (!fs.existsSync(codesPath)) {
  fs.writeFileSync(codesPath, JSON.stringify([]));
}

// Utility to save the current OTP to codes.json
function saveToFile(otpObj) {
  try {
    const codes = JSON.parse(fs.readFileSync(codesPath, 'utf8'));
    codes.push(otpObj);
    fs.writeFileSync(codesPath, JSON.stringify(codes, null, 2));
  } catch (err) {
    console.error('⚠️ Failed to write OTP to file:', err);
  }
}

// Utility to remove OTP after verification
function removeFromFile(hash) {
  try {
    const codes = JSON.parse(fs.readFileSync(codesPath, 'utf8'));
    const updated = codes.filter(c => c.hash !== hash);
    fs.writeFileSync(codesPath, JSON.stringify(updated, null, 2));
  } catch (err) {
    console.error('⚠️ Failed to delete OTP from file:', err);
  }
}

// 🔐 Generate new OTP
function generateOTP() {
  const code = Math.floor(100000 + Math.random() * 900000).toString();
  const hash = crypto.createHash('sha256').update(code).digest('hex');

  currentOTP = { hash, expires: Date.now() + 3 * 60 * 1000 }; // 3 min validity

  // Save to file
  saveToFile({
    ...currentOTP,
    created: new Date().toISOString(),
  });

  return code;
}

// ✅ Verify OTP and delete once valid
function verifyOTP(code) {
  if (!currentOTP) return false;
  const now = Date.now();
  const hash = crypto.createHash('sha256').update(code).digest('hex');

  const valid = hash === currentOTP.hash && now < currentOTP.expires;
  if (valid) {
    removeFromFile(hash);
    currentOTP = null; // clear in-memory OTP
  }
  return valid;
}

module.exports = { generateOTP, verifyOTP };
