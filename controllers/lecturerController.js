const pool = require('../db');

// Add a new report
exports.addReport = async (req, res) => {
  const data = req.body;
  try {
    const result = await pool.query(
      `INSERT INTO lecturer_reports 
      (faculty_name, class_name, week_of_reporting, date_of_lecture, course_name, course_code, lecturer_name,
      actual_students_present, total_registered_students, venue, scheduled_time, topic, outcomes, recommendations)
      VALUES ($1,$2,$3,$4,$5,$6,$7,$8,$9,$10,$11,$12,$13,$14) RETURNING *`,
      [
        data.faculty_name,
        data.class_name,
        data.week_of_reporting,
        data.date_of_lecture,
        data.course_name,
        data.course_code,
        data.lecturer_name,
        data.actual_students_present,
        data.total_registered_students,
        data.venue,
        data.scheduled_time,
        data.topic,
        data.outcomes,
        data.recommendations
      ]
    );
    res.json(result.rows[0]);
  } catch (err) {
    console.error(err);
    res.status(500).send('Server error');
  }
};

// Get all reports
exports.getReports = async (req, res) => {
  try {
    const result = await pool.query('SELECT * FROM lecturer_reports ORDER BY id DESC');
    res.json(result.rows);
  } catch (err) {
    console.error(err);
    res.status(500).send('Server error');
  }
};

// ✅ Add PRL feedback to a report
exports.addFeedback = async (req, res) => {
  const { id } = req.params;
  const { feedback } = req.body;

  if (!feedback) {
    return res.status(400).json({ error: 'Feedback is required' });
  }

  try {
    const result = await pool.query(
      `UPDATE lecturer_reports 
       SET prl_feedback = $1 
       WHERE id = $2 
       RETURNING *`,
      [feedback, id]
    );

    if (result.rows.length === 0) {
      return res.status(404).json({ error: 'Report not found' });
    }

    res.json(result.rows[0]);
  } catch (err) {
    console.error('Error adding feedback:', err);
    res.status(500).json({ error: 'Server error' });
  }
};

// Add PRL feedback to a report
exports.addFeedback = async (req, res) => {
  const { id } = req.params;
  const { feedback } = req.body;

  if (!feedback) {
    return res.status(400).json({ error: 'Feedback is required' });
  }

  try {
    const result = await pool.query(
      'UPDATE lecturer_reports SET prl_feedback = $1 WHERE id = $2 RETURNING *',
      [feedback, id]
    );

    if (result.rows.length === 0) {
      return res.status(404).json({ error: 'Report not found' });
    }

    res.json(result.rows[0]);
  } catch (err) {
    console.error('Error updating feedback:', err);
    res.status(500).send('Server error');
  }
};

// Get lectures assigned to this lecturer (by name for now)
exports.getLecturerClasses = async (req, res) => {
  const { lecturerName } = req.params;

  try {
    const result = await pool.query(
      `SELECT l.*, c.course_name 
       FROM lectures l
       JOIN courses c ON l.course_id = c.id
       WHERE c.lecturer_name = $1
       ORDER BY l.scheduled_time DESC`,
      [lecturerName]
    );
    res.json(result.rows);
  } catch (err) {
    console.error('Error fetching classes:', err);
    res.status(500).json({ error: 'Failed to load classes' });
  }
};

exports.getLecturerRatings = async (req, res) => {
  const { lecturerName } = req.params;

  try {
    const result = await pool.query(
      `SELECT r.rating, r.comment, l.lecture_name, s.name AS student_name
       FROM ratings r
       JOIN lectures l ON r.lecture_id = l.id
       JOIN courses c ON l.course_id = c.id
       JOIN students s ON r.student_id = s.id
       WHERE c.lecturer_name = $1
       ORDER BY r.id DESC`,
      [lecturerName]
    );
    res.json(result.rows);
  } catch (err) {
    console.error('Error fetching ratings:', err);
    res.status(500).json({ error: 'Failed to load ratings' });
  }
};

// Add this function in lecturerController.js (anywhere above the exports)
exports.getLecturerClasses = async (req, res) => {
  const { lecturerName } = req.params;

  try {
    const result = await pool.query(
      `SELECT l.*, c.course_name 
       FROM lectures l
       JOIN courses c ON l.course_id = c.id
       WHERE c.lecturer_name = $1
       ORDER BY l.scheduled_time DESC`,
      [lecturerName]
    );
    res.json(result.rows);
  } catch (err) {
    console.error('Error fetching classes:', err);
    res.status(500).json({ error: 'Failed to load classes' });
  }
};

exports.getLecturerRatings = async (req, res) => {
  const { lecturerName } = req.params;

  try {
    const result = await pool.query(
      `SELECT r.rating, r.comment, l.lecture_name, s.name AS student_name
       FROM ratings r
       JOIN lectures l ON r.lecture_id = l.id
       JOIN courses c ON l.course_id = c.id
       JOIN students s ON r.student_id = s.id
       WHERE c.lecturer_name = $1
       ORDER BY r.id DESC`,
      [lecturerName]
    );
    res.json(result.rows);
  } catch (err) {
    console.error('Error fetching ratings:', err);
    res.status(500).json({ error: 'Failed to load ratings' });
  }
};