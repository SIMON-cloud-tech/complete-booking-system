// ===============================
// TOAST NOTIFICATION SYSTEM
// ===============================
document.addEventListener("DOMContentLoaded", () => {
  // Create toast container dynamically (if not already in HTML)
  let toast = document.getElementById("toast");
  if (!toast) {
    toast = document.createElement("div");
    toast.id = "toast";
    toast.className = "toast";
    document.body.appendChild(toast);
  }

  /**
   * showToast(message, type)
   * @param {string} message - text to display in toast
   * @param {"success" | "error" | "warning" | "info"} [type="success"]
   */
  window.showToast = function (message, type = "success") {
    const colors = {
      success: "#16a34a",
      error: "#dc2626",
      warning: "#f97316",
      info: "#0ea5e9",
    };

    toast.textContent = message;
    toast.style.background = colors[type] || colors.success;
    toast.classList.add("show");

    // Auto-hide after 3 seconds
    clearTimeout(window.toastTimer);
    window.toastTimer = setTimeout(() => {
      toast.classList.remove("show");
    }, 3000);
  };
});
