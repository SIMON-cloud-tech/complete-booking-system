// public/remind.js
document.addEventListener('DOMContentLoaded', () => {
  const sidebarItems = document.querySelectorAll('.sidebar li');
  const display = document.getElementById('display-area');

  sidebarItems.forEach(item => {
    item.addEventListener('click', async () => {
      const view = item.getAttribute('data-view');
      if (view !== 'reminders') return;

      try {
        const res = await fetch('/api/reminders');
        const data = await res.json();

        if (!Array.isArray(data) || data.length === 0) {
          display.innerHTML = `<p>No reminders available.</p>`;
          return;
        }

        display.innerHTML = `
          <h3>⏰ Reminders</h3>
          <table class="styled-table">
            <thead>
              <tr>
                <th>Client</th>
                <th>Service</th>
                <th>Time</th>
              </tr>
            </thead>
            <tbody>
              ${data.map(r => `
                <tr>
                  <td>${r.name || 'N/A'}</td>
                  <td>${r.service || 'N/A'}</td>
                  <td>${r.time || 'N/A'}</td>
                </tr>
              `).join('')}
            </tbody>
          </table>
        `;
      } catch (err) {
        console.error('❌ Error loading reminders:', err);
        display.innerHTML = '<p>Error loading reminders.</p>';
      }
    });
  });
});
