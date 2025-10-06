// backend/controllers/prlController.js
const pool = require('../db');

// Get all courses (PRL sees all)
exports.getPRLCourses = async (req, res) => {
  try {
    const result = await pool.query(`
      SELECT c.id, c.course_name, c.lecturer_name, COUNT(l.id) AS lecture_count
      FROM courses c
      LEFT JOIN lectures l ON c.id = l.course_id
      GROUP BY c.id
      ORDER BY c.course_name
    `);
    res.json(result.rows);
  } catch (err) {
    console.error('Error fetching PRL courses:', err);
    res.status(500).json({ error: 'Failed to load courses' });
  }
};

// Get all lectures (for Classes)
exports.getPRLClasses = async (req, res) => {
  try {
    const result = await pool.query(`
      SELECT l.*, c.course_name
      FROM lectures l
      JOIN courses c ON l.course_id = c.id
      ORDER BY l.scheduled_time DESC
    `);
    res.json(result.rows);
  } catch (err) {
    console.error('Error fetching PRL classes:', err);
    res.status(500).json({ error: 'Failed to load classes' });
  }
};

// Get aggregated ratings (for Rating module)
exports.getPRLRatings = async (req, res) => {
  try {
    const result = await pool.query(`
      SELECT 
        l.lecture_name,
        c.course_name,
        c.lecturer_name,
        AVG(r.rating) AS avg_rating,
        COUNT(r.id) AS rating_count
      FROM ratings r
      JOIN lectures l ON r.lecture_id = l.id
      JOIN courses c ON l.course_id = c.id
      GROUP BY l.id, c.id
      ORDER BY avg_rating DESC
    `);
    res.json(result.rows);
  } catch (err) {
    console.error('Error fetching PRL ratings:', err);
    res.status(500).json({ error: 'Failed to load ratings' });
  }
};

// Get monitoring stats for PL
exports.getPLMonitoring = async (req, res) => {
  try {
    // Get total students
    const studentsRes = await pool.query('SELECT COUNT(*) FROM students');
    
    // Get total classes (lectures)
    const classesRes = await pool.query('SELECT COUNT(*) FROM lectures');
    
    res.json({
      totalStudents: parseInt(studentsRes.rows[0].count),
      totalClasses: parseInt(classesRes.rows[0].count)
    });
  } catch (err) {
    console.error('Error fetching PL monitoring:', err);
    res.status(500).json({ error: 'Failed to load stats' });
  }
};