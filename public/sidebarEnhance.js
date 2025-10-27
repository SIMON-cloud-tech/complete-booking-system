// HANDLE SIDEBAR VIEWS (Clients + Analytics)
document.addEventListener('DOMContentLoaded', () => {
  const display = document.getElementById('display-area');

  document.querySelectorAll('.sidebar li').forEach(item => {
    item.addEventListener('click', async () => {
      const view = item.getAttribute('data-view');

      // CLIENTS VIEW
      if (view === 'clients') {
        try {
          const res = await fetch('/api/bookings');
          const bookings = await res.json();

          if (Array.isArray(bookings) && bookings.length > 0) {
            display.innerHTML = renderClientsSection(bookings);
            initSearchFilter(bookings);
          } else {
            display.innerHTML = '<p>No clients found yet.</p>';
          }
        } catch (err) {
          console.error('❌ Failed to load clients:', err);
          display.innerHTML = '<p>Error loading clients data.</p>';
        }
      }

      // ANALYTICS VIEW
      if (view === 'analytics') {
        try {
          const res = await fetch('/api/bookings');
          const bookings = await res.json();

          if (Array.isArray(bookings) && bookings.length > 0) {
            display.innerHTML = renderAnalytics(bookings);
          } else {
            display.innerHTML = '<p>No analytics available yet — no bookings found.</p>';
          }
        } catch (err) {
          console.error('❌ Failed to load analytics:', err);
          display.innerHTML = '<p>Error loading analytics data.</p>';
        }
      }
    });
  });
});

// =========================================
// CLIENTS SECTION + SEARCH BAR
// =========================================
function renderClientsSection(bookings) {
  return `
    <div class="clients-section">
      <div class="clients-header">
        <h3>Registered Clients</h3>
        <input 
          type="text" 
          id="client-search" 
          placeholder="Search by name, service, or phone..."
          class="search-bar"
        />
      </div>
      ${renderClientsTable(bookings)}
    </div>
  `;
}

function renderClientsTable(bookings) {
  return `
    <table id="clients-table">
      <thead>
        <tr>
          <th>Name</th>
          <th>Service</th>
          <th>Time</th>
          <th>Phone</th>
        </tr>
      </thead>
      <tbody>
        ${bookings
          .map(
            b => `
          <tr>
            <td data-label="Name">${b.name}</td>
            <td data-label="Service">${b.service}</td>
            <td data-label="Time">${b.time}</td>
            <td data-label="Phone">${b.clientPhone}</td>
          </tr>`
          )
          .join('')}
      </tbody>
    </table>
  `;
}

function initSearchFilter(bookings) {
  const searchInput = document.getElementById('client-search');
  const tableBody = document.querySelector('#clients-table tbody');

  searchInput.addEventListener('input', e => {
    const query = e.target.value.toLowerCase();

    const filtered = bookings.filter(b =>
      b.name.toLowerCase().includes(query) ||
      b.service.toLowerCase().includes(query) ||
      b.clientPhone.toLowerCase().includes(query)
    );

    tableBody.innerHTML = filtered
      .map(
        b => `
        <tr>
          <td data-label="Name">${b.name}</td>
          <td data-label="Service">${b.service}</td>
          <td data-label="Time">${b.time}</td>
          <td data-label="Phone">${b.clientPhone}</td>
        </tr>`
      )
      .join('');

    if (filtered.length === 0) {
      tableBody.innerHTML = `
        <tr>
          <td colspan="4" style="text-align:center; color:#777; padding:12px;">
            No matching clients found.
          </td>
        </tr>`;
    }
  });
}

// =========================================
// ANALYTICS SECTION
// =========================================
function renderAnalytics(bookings) {
  // Count how many times each service is booked
  const serviceCount = {};
  bookings.forEach(b => {
    const key = b.service.toLowerCase();
    serviceCount[key] = (serviceCount[key] || 0) + 1;
  });

  // Create table rows with recommendations
  const rows = Object.entries(serviceCount)
    .map(([service, count]) => {
      const recommendation =
        count >= 10
          ? '🔥 Very popular! Consider premium packages.'
          : count >= 5
          ? '⭐ Performing well. Keep promoting.'
          : '📣 Needs more visibility. Try discounts.';

      return `
        <tr>
          <td data-label="Service">${capitalize(service)}</td>
          <td data-label="Times Booked">${count}</td>
          <td data-label="Recommendation">${recommendation}</td>
        </tr>`;
    })
    .join('');

  return `
    <div class="analytics-section">
      <h3>Service Analytics</h3>
      <table id="analytics-table">
        <thead>
          <tr>
            <th>Service</th>
            <th>Times Booked</th>
            <th>Recommendation</th>
          </tr>
        </thead>
        <tbody>${rows}</tbody>
      </table>
    </div>
  `;
}

// Helper
function capitalize(str) {
  return str.charAt(0).toUpperCase() + str.slice(1);
}
