const path = require('path');
require('dotenv').config({ path: path.resolve(__dirname, '.env') });
const express = require('express');
const cors = require('cors');
const connectDB = require('./config/db');
const urlRoutes = require('./routes/urlRoutes');

const app = express();

// Connect to MongoDB dynamically using config/db.js
connectDB();

// Enable CORS for cross-origin requests (e.g. from Vite dev server)
app.use(cors({
    origin: "https://my-url-shortener-app.vercel.app" // No slash at the end!
}));

// Express JSON parsing middleware
app.use(express.json());

// Bind URL Router to root path
app.use('/', urlRoutes);

// Fallback Route Handler for unhandled routes
app.use((req, res) => {
  return res.status(404).json({ error: 'Endpoint not found' });
});

// Port configuration dynamically parsed from process.env
const PORT = process.env.PORT || 3000;

app.listen(PORT, () => {
  console.log(`Server successfully started on port ${PORT}`);
});
