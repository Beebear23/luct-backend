// backend/server.js
const express = require('express');
const cors = require('cors');
const pool = require('./db'); // Make sure this points to your MySQL/PostgreSQL config

const app = express();

// ✅ Fix 1: Configure CORS explicitly for your live frontend
const corsOptions = {
  origin: [
    'http://localhost:3000', // for local development
    'https://luct-frontend-1w50.onrender.com' // your live frontend
  ],
  credentials: true,
  optionsSuccessStatus: 200
};
app.use(cors(corsOptions));

app.use(express.json());

// ✅ Fix 2: Use consistent route names (likely "lecturer", not "lecture")
const lecturerRoutes = require('./routes/lecturerRoutes');
const prlRoutes = require('./routes/prlRoutes');
const plRoutes = require('./routes/plRoutes');
const studentRoutes = require('./routes/studentRoutes');

// Use '/api/lecturer' (not '/api/lecture') unless your route files expect 'lecture'
app.use('/api/lecturer', lecturerRoutes);
app.use('/api/prl', prlRoutes);
app.use('/api/pl', plRoutes);
app.use('/api/student', studentRoutes);

// Test route
app.get('/api/test', (req, res) => {
  res.json({ message: 'Backend is working!', time: new Date().toISOString() });
});

const PORT = process.env.PORT || 5000;
app.listen(PORT, () => {
  console.log(`✅ Server running on port ${PORT}`);
  console.log(`🌍 CORS allowed origins: ${corsOptions.origin.join(', ')}`);
});