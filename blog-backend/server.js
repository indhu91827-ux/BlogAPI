
// Load environment variables
require('dotenv').config();
// Import the Express application from the app.js file
const app = require('./src/app');
// Define the port to listen on, defaulting to 5000 if not specified in environment variables
const PORT = process.env.PORT || 5000;
// Start the server and listen on the specified port
app.listen(PORT, () => {
  console.log(`Server running on port ${PORT}`);
});