const express = require('express');
const cors = require('cors');
const { Pool } = require('pg');

const app = express();
const port = 5000;

app.use(cors());
app.use(express.json());

const pool = new Pool({
  host: process.env.DB_HOST || 'db',
  port: parseInt(process.env.DB_PORT || '5432', 10),
  user: process.env.DB_USER || 'schooluser',
  password: process.env.DB_PASSWORD || 'schoolpass',
  database: process.env.DB_NAME || 'schooldb',
});

const students = [
  {
    studentId: 'ST001',
    name: 'Emmanuel Adedoyin',
    class: 'SS3',
    session: '2025/2026',
    term: 'Third Term',
    subjects: { English: 82, Mathematics: 91, Physics: 88, Chemistry: 79, Biology: 85 },
  },
  {
    studentId: 'ST002',
    name: 'Grace Johnson',
    class: 'SS3',
    session: '2025/2026',
    term: 'Third Term',
    subjects: { English: 76, Mathematics: 81, Physics: 74, Chemistry: 72, Biology: 80 },
  },
  {
    studentId: 'ST003',
    name: 'Daniel Williams',
    class: 'SS3',
    session: '2025/2026',
    term: 'Third Term',
    subjects: { English: 65, Mathematics: 69, Physics: 71, Chemistry: 66, Biology: 70 },
  },
  {
    studentId: 'ST004',
    name: 'Sarah Ahmed',
    class: 'SS3',
    session: '2025/2026',
    term: 'Third Term',
    subjects: { English: 91, Mathematics: 95, Physics: 93, Chemistry: 90, Biology: 94 },
  },
  {
    studentId: 'ST005',
    name: 'Michael Brown',
    class: 'SS3',
    session: '2025/2026',
    term: 'Third Term',
    subjects: { English: 58, Mathematics: 62, Physics: 60, Chemistry: 59, Biology: 61 },
  },
];

async function ensureDatabase() {
  await pool.query(`
    CREATE TABLE IF NOT EXISTS students (
      student_id TEXT PRIMARY KEY,
      name TEXT NOT NULL,
      class TEXT NOT NULL,
      session TEXT NOT NULL,
      term TEXT NOT NULL,
      subjects JSONB NOT NULL
    )
  `);

  const { rows } = await pool.query('SELECT COUNT(*) FROM students');
  if (parseInt(rows[0].count, 10) === 0) {
    const insertQuery = `
      INSERT INTO students (student_id, name, class, session, term, subjects)
      VALUES ($1, $2, $3, $4, $5, $6)
      ON CONFLICT (student_id) DO NOTHING
    `;

    for (const student of students) {
      await pool.query(insertQuery, [
        student.studentId,
        student.name,
        student.class,
        student.session,
        student.term,
        student.subjects,
      ]);
    }
  }
}

app.get('/api/student/:studentId', async (req, res) => {
  const { studentId } = req.params;

  try {
    const { rows } = await pool.query(
      'SELECT student_id, name, class, session, term, subjects FROM students WHERE student_id = $1',
      [studentId]
    );

    if (rows.length === 0) {
      return res.status(404).json({ message: 'Student not found' });
    }

    const student = rows[0];
    student.studentId = student.student_id;
    delete student.student_id;

    res.json(student);
  } catch (error) {
    console.error(error);
    res.status(500).json({ message: 'Internal server error' });
  }
});

app.get('/api/health', async (req, res) => {
  try {
    await pool.query('SELECT 1');
    res.json({ status: 'ok' });
  } catch (error) {
    console.error(error);
    res.status(500).json({ status: 'error' });
  }
});

ensureDatabase()
  .then(() => {
    app.listen(port, () => {
      console.log(`API server running on port ${port}`);
    });
  })
  .catch((error) => {
    console.error('Failed to initialize database:', error);
    process.exit(1);
  });
