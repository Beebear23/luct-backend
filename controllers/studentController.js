const pool = require('../db');

// ==================== REGISTER STUDENT ====================
exports.registerStudent = async (req, res) => {
  const { name, email, student_number } = req.body;

  if (!name || !email || !student_number) {
    return res.status(400).json({ error: 'All fields are required' });
  }

  try {
    const existing = await pool.query(
      'SELECT * FROM students WHERE student_number = $1',
      [student_number]
    );

    if (existing.rows.length > 0) {
      return res.status(409).json({ error: 'Student number already registered' });
    }

    const result = await pool.query(
      'INSERT INTO students (name, email, student_number) VALUES ($1,$2,$3) RETURNING *',
      [name, email, student_number]
    );
    res.status(201).json(result.rows[0]);
  } catch (err) {
    console.error('❌ Registration error:', err);
    if (err.code === '23505') {
      res.status(409).json({ error: 'Student number already exists' });
    } else {
      res.status(500).json({ error: 'Registration failed' });
    }
  }
};

// ==================== LOGIN STUDENT ====================
exports.loginStudent = async (req, res) => {
  const { student_number } = req.body;

  if (!student_number) {
    return res.status(400).json({ error: 'Student number is required' });
  }

  try {
    const result = await pool.query(
      'SELECT id, name, email, student_number FROM students WHERE student_number = $1',
      [student_number.trim()]
    );

    if (result.rows.length === 0) {
      return res.status(404).json({ error: 'Student not found' });
    }

    res.json({ student: result.rows[0] });
  } catch (err) {
    console.error('❌ Login error:', err);
    res.status(500).json({ error: 'Login failed' });
  }
};

// ==================== GET LECTURES FOR STUDENT ====================
exports.getLecturesForStudent = async (req, res) => {
  const { studentId } = req.params;

  try {
    const result = await pool.query(
      `SELECT l.id, l.lecture_name, l.scheduled_time, l.venue, c.course_name
       FROM student_lectures sl
       JOIN lectures l ON sl.lecture_id = l.id
       JOIN courses c ON l.course_id = c.id
       WHERE sl.student_id = $1`,
      [studentId]
    );
    res.json(result.rows);
  } catch (err) {
    console.error('❌ Error fetching lectures for student:', err);
    res.status(500).json({ error: 'Failed to fetch lectures' });
  }
};

// ==================== ADD RATING ====================
exports.addRating = async (req, res) => {
  const { student_id, lecture_name, rating, comment } = req.body;

  if (!student_id || !lecture_name || !rating) {
    return res.status(400).json({ error: 'Missing required fields' });
  }

  try {
    const lectureResult = await pool.query(
      'SELECT id FROM lectures WHERE lecture_name = $1',
      [lecture_name]
    );

    if (lectureResult.rows.length === 0) {
      return res.status(400).json({ error: 'Lecture not found' });
    }

    const lecture_id = lectureResult.rows[0].id;

    await pool.query(
      `INSERT INTO ratings (student_id, lecture_id, rating, comment)
       VALUES ($1, $2, $3, $4)`,
      [student_id, lecture_id, rating, comment || null]
    );

    res.json({ message: '✅ Rating added successfully!' });
  } catch (err) {
    console.error('Error adding rating:', err);
    res.status(500).json({ error: 'Failed to add rating' });
  }
};

// ==================== GET RATINGS FOR STUDENT ====================
exports.getRatingsForStudent = async (req, res) => {
  const { studentId } = req.params;

  try {
    const result = await pool.query(
      `SELECT 
         r.id, 
         r.rating, 
         r.comment, 
         l.lecture_name,
         c.course_name
       FROM ratings r
       JOIN lectures l ON r.lecture_id = l.id
       JOIN courses c ON l.course_id = c.id
       WHERE r.student_id = $1`,
      [studentId]
    );
    res.json(result.rows);
  } catch (err) {
    console.error('❌ Error fetching ratings:', err);
    res.status(500).json({ error: 'Failed to fetch ratings' });
  }
};