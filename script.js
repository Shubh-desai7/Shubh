// Airtable configuration
const AIRTABLE_API_KEY = 'YOUR_AIRTABLE_API_KEY'; // Replace with your actual API key
const AIRTABLE_BASE_ID = 'YOUR_BASE_ID'; // Replace with your actual base ID
const AIRTABLE_TABLE_NAME = 'YOUR_TABLE_NAME'; // Replace with your actual table name

// DOM elements
const form = document.getElementById('dataForm');
const messageDiv = document.getElementById('message');
const submitBtn = document.querySelector('.submit-btn');

// Form submission handler
form.addEventListener('submit', async (e) => {
    e.preventDefault();
    
    // Get form data
    const formData = new FormData(form);
    const data = {
        name: formData.get('name').trim(),
        phone: formData.get('phone').trim(),
        email: formData.get('email').trim()
    };
    
    // Validate form data
    if (!validateForm(data)) {
        return;
    }
    
    // Show loading state
    showMessage('Submitting your information...', 'loading');
    submitBtn.disabled = true;
    
    try {
        // Send data to Airtable
        await submitToAirtable(data);
        
        // Show success message
        showMessage('Thank you! Your information has been submitted successfully.', 'success');
        
        // Reset form
        form.reset();
        
    } catch (error) {
        console.error('Error submitting form:', error);
        showMessage('Sorry, there was an error submitting your information. Please try again.', 'error');
    } finally {
        submitBtn.disabled = false;
    }
});

// Form validation
function validateForm(data) {
    // Check if all fields are filled
    if (!data.name || !data.phone || !data.email) {
        showMessage('Please fill in all required fields.', 'error');
        return false;
    }
    
    // Validate email format
    const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    if (!emailRegex.test(data.email)) {
        showMessage('Please enter a valid email address.', 'error');
        return false;
    }
    
    // Validate phone number (basic validation)
    const phoneRegex = /^[\+]?[1-9][\d]{0,15}$/;
    if (!phoneRegex.test(data.phone.replace(/[\s\-\(\)]/g, ''))) {
        showMessage('Please enter a valid phone number.', 'error');
        return false;
    }
    
    return true;
}

// Submit data to Airtable
async function submitToAirtable(data) {
    const url = `https://api.airtable.com/v0/${AIRTABLE_BASE_ID}/${AIRTABLE_TABLE_NAME}`;
    
    const response = await fetch(url, {
        method: 'POST',
        headers: {
            'Authorization': `Bearer ${AIRTABLE_API_KEY}`,
            'Content-Type': 'application/json'
        },
        body: JSON.stringify({
            records: [
                {
                    fields: {
                        Name: data.name,
                        Phone: data.phone,
                        Email: data.email,
                        'Submission Date': new Date().toISOString()
                    }
                }
            ]
        })
    });
    
    if (!response.ok) {
        const errorData = await response.json();
        throw new Error(`Airtable API error: ${errorData.error?.message || 'Unknown error'}`);
    }
    
    return await response.json();
}

// Show message to user
function showMessage(text, type) {
    messageDiv.textContent = text;
    messageDiv.className = `message ${type}`;
    
    // Auto-hide success messages after 5 seconds
    if (type === 'success') {
        setTimeout(() => {
            messageDiv.style.display = 'none';
        }, 5000);
    }
}

// Real-time validation feedback
const inputs = form.querySelectorAll('input');
inputs.forEach(input => {
    input.addEventListener('blur', () => {
        validateField(input);
    });
    
    input.addEventListener('input', () => {
        // Clear error styling on input
        input.style.borderColor = '#e1e5e9';
    });
});

function validateField(input) {
    const value = input.value.trim();
    
    if (input.hasAttribute('required') && !value) {
        input.style.borderColor = '#ff6b6b';
        return false;
    }
    
    if (input.type === 'email' && value) {
        const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
        if (!emailRegex.test(value)) {
            input.style.borderColor = '#ff6b6b';
            return false;
        }
    }
    
    if (input.type === 'tel' && value) {
        const phoneRegex = /^[\+]?[1-9][\d]{0,15}$/;
        if (!phoneRegex.test(value.replace(/[\s\-\(\)]/g, ''))) {
            input.style.borderColor = '#ff6b6b';
            return false;
        }
    }
    
    input.style.borderColor = '#667eea';
    return true;
}
