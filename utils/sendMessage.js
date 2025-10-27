function sendMessage(type, booking) {
  const { name, service, time, clientPhone } = booking;

  if (type === 'client') {
    console.log(`📩 To Client (${clientPhone}): Hello ${name}, your ${service} at ${time} is confirmed.`);
  } else if (type === 'business') {
    console.log(`📩 To Business: New booking from ${name} for ${service} at ${time}.`);
  } else {
    console.warn('⚠️ Unknown message type:', type);
  }
}

module.exports = { sendMessage };