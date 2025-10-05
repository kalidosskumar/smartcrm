const params = new URLSearchParams(window.location.search);
const id = params.get("id");
let customers = JSON.parse(localStorage.getItem("customers")) || [];
const customer = customers.find(c => c.id == id);

const detailDiv = document.getElementById("customerDetail");

if (customer) {
  detailDiv.innerHTML = `
    <div class="card">
      <label>Name:</label>
      <input type="text" id="editName" value="${customer.name}">
      <label>Phone:</label>
      <input type="text" id="editPhone" value="${customer.phone}">
      <label>Status:</label>
      <select id="editStatus">
        <option ${customer.status === "Active" ? "selected" : ""}>Active</option>
        <option ${customer.status === "Inactive" ? "selected" : ""}>Inactive</option>
      </select>
      <button onclick="saveCustomer(${id})">💾 Save Changes</button>
      <button onclick="deleteCustomer(${id})" class="danger">🗑️ Delete</button>
    </div>
  `;
} else {
  detailDiv.innerHTML = "<p>Customer not found!</p>";
}

function saveCustomer(id) {
  const updated = {
    ...customer,
    name: document.getElementById("editName").value,
    phone: document.getElementById("editPhone").value,
    status: document.getElementById("editStatus").value
  };

  customers = customers.map(c => c.id === id ? updated : c);
  localStorage.setItem("customers", JSON.stringify(customers));
  alert("✅ Customer updated successfully!");
  window.location.href = "customerList.html";
}

function deleteCustomer(id) {
  if (confirm("Are you sure you want to delete this customer?")) {
    customers = customers.filter(c => c.id !== id);
    localStorage.setItem("customers", JSON.stringify(customers));
    window.location.href = "customerList.html";
  }
}

function logout() {
  localStorage.removeItem("loggedIn");
  window.location.href = "index.html";
}
