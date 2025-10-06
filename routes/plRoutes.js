// backend/routes/plRoutes.js
const express = require('express');
const router = express.Router();

// Import ALL needed functions
const {
  addCourse,
  getCourses,
  addLecturer,
  getLecturers,
  addLecture,
  getLectures,
  getPLReports,
  getPLMonitoring  // 👈 ADD THIS
} = require('../controllers/plController');

// Courses
router.post('/courses', addCourse);
router.get('/courses', getCourses);

// Lecturers
router.post('/lecturers', addLecturer);
router.get('/lecturers', getLecturers);

// Lectures
router.post('/lectures', addLecture);
router.get('/lectures', getLectures);

// Reports (NEW)
router.get('/reports', getPLReports); // ✅ Now getPLReports is defined

router.get('/monitoring', getPLMonitoring);

module.exports = router;