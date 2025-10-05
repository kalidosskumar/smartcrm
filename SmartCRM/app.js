
// Placeholder for Firebase integration
// (firebaseConfig will be placed here when connecting to Firestore)
console.log("SmartCRM App Loaded");

const app = document.getElementById('app');

function renderDashboard() {
  app.innerHTML = `
    <header>SmartCRM Dashboard</header>
    <div class="dashboard">
      <div class="card" onclick="filterList('active')">👤 Active: 120</div>
      <div class="card" onclick="filterList('pending')">⏳ Pending: 45</div>
      <div class="card" onclick="filterList('inactive')">🚫 Inactive: 15</div>
      <div class="card" onclick="filterList('met')">✅ Met: 80</div>
      <div class="card" onclick="filterList('not_met')">❌ Not Met: 100</div>
    </div>
    <div class="navbar">
      <button onclick="renderDashboard()">🏠 Dashboard</button>
      <button onclick="renderCustomers()">👥 Customers</button>
      <button onclick="renderReminders()">⏰ Reminders</button>
    </div>
  `;
}

function renderCustomers() {
  app.innerHTML = `
    <header>Customer List</header>
    <p style="padding:15px;">[Customer list with WhatsApp, Call, Investments, and Reminders will be displayed here]</p>
    <div class="navbar">
      <button onclick="renderDashboard()">🏠 Dashboard</button>
      <button onclick="renderCustomers()">👥 Customers</button>
      <button onclick="renderReminders()">⏰ Reminders</button>
    </div>
  `;
}

function renderReminders() {
  app.innerHTML = \`
    <header>Reminders</header>
    <p style="padding:15px;">[Reminder list linked with customer details will appear here]</p>
    <div class="navbar">
      <button onclick="renderDashboard()">🏠 Dashboard</button>
      <button onclick="renderCustomers()">👥 Customers</button>
      <button onclick="renderReminders()">⏰ Reminders</button>
    </div>
  \`;
}

function filterList(type) {
  alert("Filtering customers by: " + type);
  renderCustomers();
}

// Start with Dashboard
renderDashboard();
