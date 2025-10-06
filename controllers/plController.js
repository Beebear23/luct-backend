// backend/controllers/plController.js
const pool = require('../db');

// --- Courses ---
exports.addCourse = async (req, res) => {
  const { course_name, lecturer_name } = req.body;
  try {
    const result = await pool.query(
      'INSERT INTO courses (course_name, lecturer_name) VALUES ($1,$2) RETURNING *',
      [course_name, lecturer_name]
    );
    res.json(result.rows[0]);
  } catch (err) {
    console.error(err);
    res.status(500).json({ error: 'Failed to add course' });
  }
};

exports.getCourses = async (req, res) => {
  try {
    const result = await pool.query('SELECT * FROM courses ORDER BY id DESC');
    res.json(result.rows);
  } catch (err) {
    console.error(err);
    res.status(500).json({ error: 'Failed to fetch courses' });
  }
};

// --- Lecturers ---
exports.addLecturer = async (req, res) => {
  const { name, email } = req.body;
  try {
    const result = await pool.query(
      'INSERT INTO lecturers (name, email) VALUES ($1,$2) RETURNING *',
      [name, email]
    );
    res.json(result.rows[0]);
  } catch (err) {
    console.error(err);
    res.status(500).json({ error: 'Failed to add lecturer' });
  }
};

exports.getLecturers = async (req, res) => {
  try {
    const result = await pool.query('SELECT * FROM lecturers ORDER BY id DESC');
    res.json(result.rows);
  } catch (err) {
    console.error(err);
    res.status(500).json({ error: 'Failed to fetch lecturers' });
  }
};

// --- Lectures ---
exports.addLecture = async (req, res) => {
  const { course_id, lecture_name, scheduled_time, venue } = req.body;
  try {
    const result = await pool.query(
      'INSERT INTO lectures (course_id, lecture_name, scheduled_time, venue) VALUES ($1,$2,$3,$4) RETURNING *',
      [course_id, lecture_name, scheduled_time, venue]
    );
    res.json(result.rows[0]);
  } catch (err) {
    console.error(err);
    res.status(500).json({ error: 'Failed to add lecture' });
  }
};

exports.getLectures = async (req, res) => {
  try {
    const result = await pool.query('SELECT l.*, c.course_name FROM lectures l JOIN courses c ON l.course_id = c.id ORDER BY l.id DESC');
    res.json(result.rows);
  } catch (err) {
    console.error(err);
    res.status(500).json({ error: 'Failed to fetch lectures' });
  }
};

// --- Reports ---
exports.getPLReports = async (req, res) => {
  try {
    const result = await pool.query(`
      SELECT * FROM lecturer_reports 
      ORDER BY date_of_lecture DESC
    `);
    res.json(result.rows);
  } catch (err) {
    console.error('Error fetching PL reports:', err);
    res.status(500).json({ error: 'Failed to load reports' });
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