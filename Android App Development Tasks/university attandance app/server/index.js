const express = require('express');
const sqlite3 = require('sqlite3').verbose();
const bcrypt = require('bcrypt');
const jwt = require('jsonwebtoken');
const cors = require('cors');

const app = express();
const db = new sqlite3.Database('./database.sqlite');
const SECRET = 'university-secret-key';

app.use(cors());
app.use(express.json());

db.serialize(() => {
  db.run(`CREATE TABLE IF NOT EXISTS users (
    id INTEGER PRIMARY KEY AUTOINCREMENT,
    username TEXT UNIQUE,
    password TEXT,
    role TEXT
  )`);

  db.run(`CREATE TABLE IF NOT EXISTS courses (
    id INTEGER PRIMARY KEY AUTOINCREMENT,
    name TEXT,
    instructor_id INTEGER,
    FOREIGN KEY(instructor_id) REFERENCES users(id)
  )`);

  db.run(`CREATE TABLE IF NOT EXISTS sessions (
    id INTEGER PRIMARY KEY AUTOINCREMENT,
    course_id INTEGER,
    date TEXT,
    is_active INTEGER DEFAULT 1,
    FOREIGN KEY(course_id) REFERENCES courses(id)
  )`);

  db.run(`CREATE TABLE IF NOT EXISTS attendance (
    id INTEGER PRIMARY KEY AUTOINCREMENT,
    session_id INTEGER,
    student_id INTEGER,
    status TEXT,
    FOREIGN KEY(session_id) REFERENCES sessions(id),
    FOREIGN KEY(student_id) REFERENCES users(id)
  )`);
});

const authenticate = (req, res, next) => {
  const token = req.headers['authorization'];
  if (!token) return res.status(401).send('Access Denied');
  try {
    const verified = jwt.verify(token.split(' ')[1], SECRET);
    req.user = verified;
    next();
  } catch (err) {
    res.status(400).send('Invalid Token');
  }
};

app.post('/auth/register', async (req, res) => {
  const { username, password, role } = req.body;
  if (!username || !password || !role) return res.status(400).send('Missing fields');
  try {
    const hashedPassword = await bcrypt.hash(password, 10);
    db.run('INSERT INTO users (username, password, role) VALUES (?, ?, ?)', [username, hashedPassword, role], (err) => {
      if (err) return res.status(400).send('Username already exists');
      res.status(201).send('User registered');
    });
  } catch (err) {
    res.status(500).send('Server error');
  }
});

app.post('/auth/login', (req, res) => {
  const { username, password } = req.body;
  db.get('SELECT * FROM users WHERE username = ?', [username], async (err, user) => {
    if (err || !user) return res.status(400).send('User not found');
    const validPass = await bcrypt.compare(password, user.password);
    if (!validPass) return res.status(400).send('Invalid password');
    const token = jwt.sign({ id: user.id, role: user.role }, SECRET);
    res.header('Authorization', token).send({ token, role: user.role, id: user.id });
  });
});

app.get('/courses', authenticate, (req, res) => {
  const query = req.user.role === 'instructor' 
    ? 'SELECT * FROM courses WHERE instructor_id = ?' 
    : 'SELECT * FROM courses';
  const params = req.user.role === 'instructor' ? [req.user.id] : [];
  db.all(query, params, (err, rows) => {
    if (err) return res.status(500).send(err.message);
    res.send(rows);
  });
});

app.post('/courses', authenticate, (req, res) => {
  if (req.user.role !== 'instructor') return res.status(403).send('Forbidden');
  const { name } = req.body;
  db.run('INSERT INTO courses (name, instructor_id) VALUES (?, ?)', [name, req.user.id], function(err) {
    if (err) return res.status(500).send(err.message);
    res.status(201).send({ id: this.lastID, name, instructor_id: req.user.id });
  });
});

app.post('/sessions', authenticate, (req, res) => {
  if (req.user.role !== 'instructor') return res.status(403).send('Forbidden');
  const { course_id } = req.body;
  const date = new Date().toISOString();
  db.run('INSERT INTO sessions (course_id, date) VALUES (?, ?)', [course_id, date], function(err) {
    if (err) return res.status(500).send(err.message);
    res.status(201).send({ id: this.lastID, course_id, date });
  });
});

app.get('/sessions/active', authenticate, (req, res) => {
  db.all('SELECT sessions.*, courses.name as courseName FROM sessions JOIN courses ON sessions.course_id = courses.id WHERE sessions.is_active = 1', (err, rows) => {
    if (err) return res.status(500).send(err.message);
    res.send(rows);
  });
});

app.post('/attendance/mark', authenticate, (req, res) => {
  if (req.user.role !== 'student') return res.status(403).send('Forbidden');
  const { session_id } = req.body;
  db.get('SELECT * FROM attendance WHERE session_id = ? AND student_id = ?', [session_id, req.user.id], (err, row) => {
    if (row) return res.status(400).send('Attendance already marked');
    db.run('INSERT INTO attendance (session_id, student_id, status) VALUES (?, ?, ?)', [session_id, req.user.id, 'present'], (err) => {
      if (err) return res.status(500).send(err.message);
      res.status(201).send('Attendance marked');
    });
  });
});

app.get('/attendance/:courseId', authenticate, (req, res) => {
  const { courseId } = req.params;
  db.all(`
    SELECT attendance.*, users.username as studentName, sessions.date 
    FROM attendance 
    JOIN sessions ON attendance.session_id = sessions.id 
    JOIN users ON attendance.student_id = users.id
    WHERE sessions.course_id = ?
  `, [courseId], (err, rows) => {
    if (err) return res.status(500).send(err.message);
    res.send(rows);
  });
});

app.listen(5000, () => console.log('Server running on port 5000'));
