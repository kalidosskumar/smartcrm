document.addEventListener("DOMContentLoaded", () => {
  const customers = JSON.parse(localStorage.getItem("customers")) || [];

  const total = customers.length;
  const active = customers.filter(c => c.status === "Active").length;
  const inactive = customers.filter(c => c.status === "Inactive").length;
  const followups = customers.filter(c => c.reminderDate).length;

  document.getElementById("totalCount").textContent = total;
  document.getElementById("activeCount").textContent = active;
  document.getElementById("inactiveCount").textContent = inactive;
  document.getElementById("followupCount").textContent = followups;
});

function logout() {
  localStorage.removeItem("loggedIn");
  window.location.href = "index.html";
}
