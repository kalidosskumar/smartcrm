// customers.js

// Reference to Firestore collection
const customersRef = db.collection("customers");

// Load Customers from Firestore
async function loadCustomers() {
  const listDiv = document.getElementById("customerList");
  listDiv.innerHTML = "";

  const snapshot = await customersRef.get();
  snapshot.forEach(doc => {
    const c = doc.data();
    const div = document.createElement("div");
    div.className = "customer-card";
    div.innerHTML = `
      <h3>${c.name}</h3>
      <p>📞 ${c.phone}</p>
      <button onclick="openWhatsApp('${c.phone}')">WhatsApp</button>
      <button onclick="makeCall('${c.phone}')">Call</button>
      <button onclick="deleteCustomer('${doc.id}')">Delete</button>
    `;
    listDiv.appendChild(div);
  });
}

// WhatsApp & Call buttons
function openWhatsApp(phone) {
  window.open(`https://wa.me/${phone}`, '_system');
}

function makeCall(phone) {
  window.location.href = `tel:${phone}`;
}

// Delete Customer
async function deleteCustomer(id) {
  if (confirm("Delete this customer?")) {
    await customersRef.doc(id).delete();
    alert("Customer deleted");
    loadCustomers();
  }
}

// Auto-load on page start
window.onload = loadCustomers;
