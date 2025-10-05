// LocalStorage-based CRM logic

function getCustomers() {
  return JSON.parse(localStorage.getItem("customers") || "[]");
}

function saveCustomers(customers) {
  localStorage.setItem("customers", JSON.stringify(customers));
}

// Add Customer
const form = document.getElementById("customerForm");
if (form) {
  form.addEventListener("submit", (e) => {
    e.preventDefault();
    const customers = getCustomers();
    const newCustomer = {
      id: Date.now(),
      name: document.getElementById("name").value,
      phone: document.getElementById("phone").value,
      status: document.getElementById("status").value,
      lastContact: new Date().toLocaleDateString(),
    };
    customers.push(newCustomer);
    saveCustomers(customers);
    alert("✅ Customer saved!");
    location.href = "list.html";
  });
}

// Display Customer List
const listContainer = document.getElementById("customerList");
if (listContainer) {
  const customers = getCustomers();
  if (customers.length === 0) {
    listContainer.innerHTML = "<p>No customers yet.</p>";
  } else {
    listContainer.innerHTML = customers
      .map(
        (c) => `
      <div class="card">
        <h3>${c.name}</h3>
        <p>${c.phone}</p>
        <button onclick="call('${c.phone}')">📞</button>
        <button onclick="whatsapp('${c.phone}')">💬</button>
        <button onclick="deleteCustomer(${c.id})">❌</button>
      </div>
    `
      )
      .join("");
  }
}

function call(phone) {
  window.open(`tel:${phone}`, "_system");
}

function whatsapp(phone) {
  window.open(`https://wa.me/${phone}`, "_system");
}

function deleteCustomer(id) {
  let customers = getCustomers();
  customers = customers.filter((c) => c.id !== id);
  saveCustomers(customers);
  location.reload();
}
