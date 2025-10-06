const express = require('express');
const router = express.Router();
const lecturerController = require('../controllers/lecturerController'); // 👈 FULL IMPORT

router.post('/report', lecturerController.addReport);
router.post('/report/:id/feedback', lecturerController.addFeedback);
console.log('✅ Lecturer routes loaded');
router.get('/test', (req, res) => {
  res.json({ message: 'Lecturer route works!' });
});

// lecturerRoutes.js
router.get('/classes/:lecturerName', lecturerController.getLecturerClasses);
router.get('/ratings/:lecturerName', lecturerController.getLecturerRatings);
router.get('/reports', lecturerController.getReports);



module.exports = router;