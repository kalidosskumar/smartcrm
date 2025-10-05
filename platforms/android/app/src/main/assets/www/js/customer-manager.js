// www/js/customer-manager.js

const CustomerManager = {

    async saveCustomer(data, id = null) {
        const userId = auth.currentUser.uid;
        try {
            const customerRef = db.collection('users').doc(userId).collection('customers');
            const dataToSave = {
                ...data,
                // Ensure dates are Firestore Timestamps
                ActivationDate: data.ActivationDate instanceof Date ? data.ActivationDate : new Date(data.ActivationDate),
                LastContactDate: data.LastContactDate instanceof Date ? data.LastContactDate : new Date(data.LastContactDate),
                updatedAt: firebase.firestore.FieldValue.serverTimestamp()
            };
            
            if (id) {
                await customerRef.doc(id).update(dataToSave);
                console.log("Customer updated successfully.");
            } else {
                await customerRef.add({
                    ...dataToSave,
                    createdAt: firebase.firestore.FieldValue.serverTimestamp()
                });
                console.log("New customer added successfully.");
            }
            this.getCustomersSorted(); // Refresh the list
        } catch (error) {
            console.error("Error saving customer:", error);
            alert("Failed to save customer data.");
        }
    },

    async getCustomersSorted() {
        const userId = auth.currentUser ? auth.currentUser.uid : null;
        if (!userId) return [];
        
        try {
            // Sorts by 'LastContactDate' (oldest first for follow-up priority)
            const snapshot = await db.collection('users').doc(userId).collection('customers')
                                     .orderBy('LastContactDate', 'asc') 
                                     .get();
            
            const customers = snapshot.docs.map(doc => ({
                id: doc.id,
                ...doc.data()
            }));

            app.renderCustomerList(customers); 
            // Update dashboard stats (Placeholder - add actual logic later)
            document.getElementById('stat-total-customers').textContent = customers.length;
            return customers;
        } catch (error) {
            console.error("Error fetching customers:", error);
            return [];
        }
    },
    
    // Placeholder for photo upload logic (requires the Camera and Storage plugins)
    async uploadCustomerPhoto(file, customerId) {
        console.log("Photo upload logic here...");
    }
};

window.CustomerManager = CustomerManager;