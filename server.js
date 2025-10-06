// backend/server.js
const express = require('express');
const cors = require('cors');
const pool = require('./db');

const app = express();

// ✅ Allow all origins in production (or restrict to your Netlify domain)
app.use(cors());

app.use(express.json());

// Routes
const lecturerRoutes = require('./routes/lecturerRoutes');
const prlRoutes = require('./routes/prlRoutes');
const plRoutes = require('./routes/plRoutes');
const studentRoutes = require('./routes/studentRoutes');

app.use('/api/lecture', lecturerRoutes);
app.use('/api/prl', prlRoutes);
app.use('/api/pl', plRoutes);
app.use('/api/student', studentRoutes);

// Test route
app.get('/api/test', (req, res) => {
  res.json({ message: 'Backend is working!' });
});

// Start server
const PORT = process.env.PORT || 5000; //Use environment PORT
app.listen(PORT, () => console.log(`Server running on port ${PORT}`));