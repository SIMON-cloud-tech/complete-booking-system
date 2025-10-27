// ==========================
// DASHBOARD INTERACTIVITY
// ==========================

// Sidebar navigation
document.querySelectorAll('.sidebar li').forEach(item => {
  item.addEventListener('click', () => {
    const view = item.getAttribute('data-view');
    loadView(view);
  });
});

// Auto-load dashboard metrics on page load
document.addEventListener('DOMContentLoaded', updateDashboardCounts);

// ==========================
// LOAD DASHBOARD METRICS
// ==========================
async function updateDashboardCounts() {
  try {
    const res = await fetch('/api/bookings');
    const bookings = await res.json();

    const totalBookings = bookings.length;
    const uniqueClients = new Set(bookings.map(b => b.name.toLowerCase())).size;

    // 🟢 Update card numbers
    document.getElementById('booking-count').innerText = totalBookings;
    document.getElementById('client-count').innerText = uniqueClients;
    document.getElementById('alert-count').innerText = totalBookings > 0 ? 1 : 0;
    document.getElementById('reminder-count').innerText = totalBookings;

  } catch (err) {
    console.error('❌ Failed to update dashboard counts:', err);
  }
}

// ==========================
// LOAD SIDEBAR VIEWS
// ==========================
function loadView(view) {
  const display = document.getElementById('display-area');

  if (view === 'bookings') {
    fetch('/api/bookings')
      .then(res => res.json())
      .then(data => {
        if (Array.isArray(data) && data.length > 0) {
          display.innerHTML = renderTable(data);
        } else {
          display.innerHTML = '<p>No bookings found yet.</p>';
        }
      })
      .catch(err => {
        console.error('❌ Failed to load bookings:', err);
        display.innerHTML = '<p>Error loading bookings.</p>';
      });
  }

  if (view === 'alerts') {
    display.innerHTML = '<p>No new alerts yet.</p>';
  }

  if (view === 'reminders') {
    display.innerHTML = '<p>No reminders yet.</p>';
  }
}

// ==========================
// RENDER BOOKINGS TABLE
// ==========================
function renderTable(bookings) {
  return `
    <table>
      <tr>
        <th>Client</th>
        <th>Service</th>
        <th>Time</th>
        <th>Date</th>
      </tr>
      ${bookings
        .map(
          b => `
          <tr>
            <td>${b.name}</td>
            <td>${b.service}</td>
            <td>${b.time}</td>
            <td>${new Date(b.date).toLocaleString()}</td>
          </tr>`
        )
        .join('')}
    </table>
  `;
}
