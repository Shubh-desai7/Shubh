# Data Collection Form

A modern, responsive web form that collects user information (name, phone number, email) and stores it in Airtable.

## Features

- ✨ Modern, responsive design with gradient background
- 📱 Mobile-friendly interface
- ✅ Real-time form validation
- 🔒 Secure data submission to Airtable
- 💫 Smooth animations and hover effects
- 📝 User-friendly error and success messages

## Setup Instructions

### 1. Airtable Setup

1. **Create an Airtable account** at [airtable.com](https://airtable.com)
2. **Create a new base** or use an existing one
3. **Create a new table** with the following fields:
   - `Name` (Single line text)
   - `Phone` (Single line text)
   - `Email` (Email)
   - `Submission Date` (Date, will be auto-filled)

### 2. Get Your Airtable Credentials

1. **Go to your Airtable account settings**
2. **Navigate to API section**
3. **Copy your API key**
4. **Get your Base ID** from the API documentation page
5. **Note your table name**

### 3. Configure the Application

1. **Open `script.js`**
2. **Replace the placeholder values** with your actual Airtable credentials:

```javascript
const AIRTABLE_API_KEY = 'YOUR_ACTUAL_API_KEY';
const AIRTABLE_BASE_ID = 'YOUR_ACTUAL_BASE_ID';
const AIRTABLE_TABLE_NAME = 'YOUR_ACTUAL_TABLE_NAME';
```

### 4. Run the Application

1. **Open `index.html` in a web browser**
2. **Or serve the files using a local server:**

```bash
# Using Python 3
python -m http.server 8000

# Using Node.js (if you have http-server installed)
npx http-server

# Using PHP
php -S localhost:8000
```

3. **Navigate to `http://localhost:8000` in your browser**

## File Structure

```
├── index.html          # Main HTML form
├── styles.css          # CSS styling
├── script.js           # JavaScript functionality and Airtable integration
└── README.md           # This file
```

## Form Fields

- **Name**: Full name (required)
- **Phone**: Phone number (required, accepts international format)
- **Email**: Email address (required, validated format)

## Validation Features

- **Required field validation**
- **Email format validation**
- **Phone number format validation**
- **Real-time visual feedback**
- **User-friendly error messages**

## Airtable Integration

The form automatically:
- Validates all input data
- Submits data to your Airtable base
- Records submission timestamp
- Handles API errors gracefully
- Shows success/error messages to users

## Security Notes

- **Never commit your API key to version control**
- **Consider using environment variables for production**
- **Airtable API keys have access to your entire base**
- **Use appropriate permissions and access controls**

## Customization

### Styling
- Modify `styles.css` to change colors, fonts, and layout
- The form uses CSS custom properties for easy theming
- Responsive design works on all screen sizes

### Functionality
- Add new fields in `index.html`
- Update validation in `script.js`
- Modify Airtable field mapping as needed

## Troubleshooting

### Common Issues

1. **"Invalid API key" error**
   - Check your Airtable API key is correct
   - Ensure the key has access to your base

2. **"Base not found" error**
   - Verify your Base ID is correct
   - Check the base exists and is accessible

3. **"Table not found" error**
   - Confirm your table name matches exactly
   - Check field names match your Airtable schema

4. **CORS errors**
   - Serve files from a local server, not file:// protocol
   - Check browser console for specific error messages

### Browser Compatibility

- Modern browsers (Chrome, Firefox, Safari, Edge)
- Requires JavaScript enabled
- Works on mobile and desktop devices

## Support

For Airtable-specific issues, refer to the [Airtable API documentation](https://airtable.com/developers/web/api/introduction).

## License

This project is open source and available under the MIT License.
