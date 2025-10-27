// =========================================
// SETTINGS SECTION FRONTEND LOGIC
// =========================================
document.addEventListener("DOMContentLoaded", () => {
  const display = document.getElementById("display-area");

  document.querySelectorAll(".sidebar li").forEach(item => {
    item.addEventListener("click", async () => {
      const view = item.getAttribute("data-view");

      if (view === "settings") {
        try {
          const res = await fetch("/api/manager");
          const manager = await res.json();
          const currentNumber = manager.number || "Not set";

          display.innerHTML = `
            <div class="settings-container">
              <h3>⚙️ Settings</h3>
              <p>Current WhatsApp Number: <strong>${currentNumber}</strong></p>
              <input id="newNumber" type="text" placeholder="Enter new WhatsApp number (e.g. 2547XXXXXXXX)" />
              <button id="updateBtn">Update WhatsApp Number</button>
              <div id="updateStatus" style="margin-top:10px;color:#666;font-size:14px;"></div>
            </div>
          `;

          const updateBtn = document.getElementById("updateBtn");
          updateBtn.addEventListener("click", async () => {
            const newNumber = document.getElementById("newNumber").value.trim();
            const status = document.getElementById("updateStatus");

            if (!newNumber) return (status.textContent = "⚠️ Please enter a number.");

            try {
              const res = await fetch("/api/generate-update-code", {
                method: "POST",
                headers: { "Content-Type": "application/json" },
                body: JSON.stringify({ newNumber })
              });
              const data = await res.json();

              if (res.ok) {
                status.innerHTML = `
                  ✅ Code sent to existing number.<br>
                  <a href="${data.whatsappLink}" target="_blank">Open WhatsApp to view the code</a>
                  <br><br>
                  <input id="verifyCode" placeholder="Enter received code" />
                  <button id="verifyBtn">Verify & Update</button>
                `;

                document.getElementById("verifyBtn").addEventListener("click", async () => {
                  const code = document.getElementById("verifyCode").value.trim();
                  if (!code) return (status.textContent = "⚠️ Enter the verification code.");

                  const verifyRes = await fetch("/api/verify-update-code", {
                    method: "POST",
                    headers: { "Content-Type": "application/json" },
                    body: JSON.stringify({ code, newNumber })
                  });
                  const verifyData = await verifyRes.json();
                  status.textContent = verifyData.message;
                });
              } else {
                status.textContent = data.message;
              }
            } catch (err) {
              console.error("❌ Error updating number:", err);
              status.textContent = "Error occurred while generating code.";
            }
          });
        } catch (err) {
          console.error("❌ Error loading settings:", err);
          display.innerHTML = "<p>Error loading settings.</p>";
        }
      }
    });
  });
});
