const express = require('express');
const router = express.Router();
const studentController = require('../controllers/studentController');

router.post('/register', studentController.registerStudent);
router.post('/login', studentController.loginStudent);

router.get('/:studentId/lectures', studentController.getLecturesForStudent);
router.post('/ratings', studentController.addRating);

// backend/routes/studentRoutes.js
router.get('/:studentId/ratings', studentController.getRatingsForStudent);

module.exports = router;
