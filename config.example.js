// Airtable Configuration Template
// Copy this file to config.js and fill in your actual values

const AIRTABLE_CONFIG = {
    // Your Airtable API key (get this from your account settings)
    API_KEY: 'YOUR_AIRTABLE_API_KEY',
    
    // Your Airtable base ID (found in the API documentation)
    BASE_ID: 'YOUR_BASE_ID',
    
    // Your table name (exactly as it appears in Airtable)
    TABLE_NAME: 'YOUR_TABLE_NAME',
    
    // Optional: Custom field mappings if your Airtable has different field names
    FIELD_MAPPINGS: {
        name: 'Name',           // Maps to 'Name' field in Airtable
        phone: 'Phone',         // Maps to 'Phone' field in Airtable
        email: 'Email',         // Maps to 'Email' field in Airtable
        date: 'Submission Date' // Maps to 'Submission Date' field in Airtable
    }
};

// Export for use in other files
if (typeof module !== 'undefined' && module.exports) {
    module.exports = AIRTABLE_CONFIG;
}
