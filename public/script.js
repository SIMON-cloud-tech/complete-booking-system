document.getElementById('booking-form').addEventListener('submit', async function (event) {
  event.preventDefault();

  const name = document.getElementById('name').value;
  const service = document.getElementById('service').value;
  const time = document.getElementById('time').value;
  const clientPhone = document.getElementById('clientPhone').value;

  try {
    const response = await fetch('/book', {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({ name, service, time, clientPhone })
    });

    const data = await response.json();

    if (response.ok) {
      document.getElementById('booking-form').reset();
      document.getElementById('success-message').style.display = 'block';
    } else {
      alert(data.message || 'Booking failed.');
    }
  } catch (error) {
    console.error('❌ Booking submission failed:', error);
    alert('Network error. Please try again.');
  }
});
// ========== DASHBOARD ACCESS FLOW ==========
const accessBtn = document.getElementById('access-dashboard');
const popup = document.getElementById('otp-popup');
const otpInput = document.getElementById('otp-input');
const submitOtp = document.getElementById('submit-otp');
const closePopup = document.getElementById('close-popup');

accessBtn.addEventListener('click', async () => {
  try {
    // Step 1: Ask server to generate code
    const res = await fetch('/generate-code');
    const data = await res.json();

    // Step 2: Open WhatsApp with prefilled message
    window.open(data.waLink, '_blank');

    // Step 3: Show OTP popup for entry
    popup.classList.remove('hidden');
    otpInput.value = '';
    otpInput.focus();
  } catch (err) {
    console.error('❌ Error generating code:', err);
    alert('Error generating access code.');
  }
});

submitOtp.addEventListener('click', async () => {
  const code = otpInput.value.trim();
  if (!code) return alert('Please enter your access code.');

  try {
    const res = await fetch('/verify-code', {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({ code })
    });

    if (res.ok) {
      // ✅ Redirect to dashboard
      window.location.href = '/dashboard';
    } else {
      alert('Invalid or expired code.');
      popup.classList.add('hidden');
    }
  } catch (err) {
    console.error('❌ Verification error:', err);
    alert('Failed to verify code.');
  }
});

closePopup.addEventListener('click', () => {
  popup.classList.add('hidden');
});
