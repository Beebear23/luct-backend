// backend/routes/prlRoutes.js
const express = require('express');
const router = express.Router();
const lecturerController = require('../controllers/lecturerController');
const prlController = require('../controllers/prlController'); // 👈 NEW

// PRL can view all lecturer reports
router.get('/prl/reports', lecturerController.getReports);

// PRL can add feedback
router.post('/prl/report/:id/feedback', lecturerController.addFeedback);

// NEW: PRL modules
router.get('/courses', prlController.getPRLCourses);
router.get('/classes', prlController.getPRLClasses);
router.get('/ratings', prlController.getPRLRatings);

module.exports = router;