// www/js/followup-engine.js

const FollowUpEngine = {
    
    LAST_CHECK_KEY: 'smartcrm_last_followup_check',

    async runDailyCheck() {
        const today = new Date().toDateString();
        const lastCheck = localStorage.getItem(FollowUpEngine.LAST_CHECK_KEY);
        
        if (lastCheck === today) {
            return; 
        }

        const customers = await CustomerManager.getCustomersSorted();
        const followUpList = customers.filter(c => {
            // Converts Firestore Timestamp to JS Date
            const lastContact = c.LastContactDate ? c.LastContactDate.toDate() : new Date(0);
            const daysSinceContact = (new Date() - lastContact) / (1000 * 60 * 60 * 24);
            // Example Rule: Follow up if last contact was 30 or more days ago
            return daysSinceContact >= 30; 
        });

        // Update dashboard stat
        document.getElementById('stat-followup-today').textContent = followUpList.length;

        // Trigger Follow-ups (Runs silently on app open)
        if (followUpList.length > 0) {
            console.log(`Sending auto-follow-ups for ${followUpList.length} customers...`);
            // You can implement an in-app notification here instead of immediate external message sending
        }

        localStorage.setItem(FollowUpEngine.LAST_CHECK_KEY, today);
    },

    // Placeholder for actual message sending logic using SocialSharing/SMS plugins
    sendAutoMessage(customer) {
        const customMessage = "Hi " + customer.Name + ", this is a quick check-in from SmartCRM. Are you ready for a follow-up?";
        const phoneNumber = customer.Phone;
        
        if (!window.plugins || !window.plugins.socialsharing || !window.sms) {
             console.log(`[Message SIMULATION for ${customer.Name}] ${customMessage}`);
             return;
        }

        // 1. Try WhatsApp
        window.plugins.socialsharing.shareViaWhatsAppToReceiver(phoneNumber, customMessage, null, null, 
            () => console.log('WhatsApp intent launched'), 
            () => {
                // 2. Fallback to SMS
                window.sms.send(phoneNumber, customMessage, {}, 
                    () => console.log('SMS sent successfully'), 
                    (e) => console.error('SMS Failed:', e)
                );
            }
        );
    }
};

window.FollowUpEngine = FollowUpEngine;