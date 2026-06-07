import { useState, useEffect } from 'react';
import axios from 'axios';

const API = 'http:

export default function App() {
  const [user, setUser] = useState<{ token: string; role: string } | null>(
    JSON.parse(localStorage.getItem('user') || 'null')
  );
  const [view, setView] = useState<'login' | 'register' | 'dashboard'>(user ? 'dashboard' : 'login');
  const [error, setError] = useState('');
  const [formData, setFormData] = useState({ username: '', password: '', role: 'student' });
  const [courses, setCourses] = useState<any[]>([]);
  const [activeSessions, setActiveSessions] = useState<any[]>([]);
  const [newCourseName, setNewCourseName] = useState('');
  const [selectedCourse, setSelectedCourse] = useState<any>(null);
  const [attendance, setAttendance] = useState<any[]>([]);

  useEffect(() => {
    if (user) {
      fetchData();
    }
  }, [user]);

  const fetchData = async () => {
    try {
      const config = { headers: { Authorization: `Bearer ${user?.token}` } };
      const [coursesRes, sessionsRes] = await Promise.all([
        axios.get(`${API}/courses`, config),
        axios.get(`${API}/sessions/active`, config)
      ]);
      setCourses(coursesRes.data);
      setActiveSessions(sessionsRes.data);
    } catch (err: any) {
      setError(err.response?.data || 'Failed to fetch data');
    }
  };

  const handleAuth = async (e: React.FormEvent) => {
    e.preventDefault();
    setError('');
    const endpoint = view === 'login' ? '/auth/login' : '/auth/register';
    try {
      const res = await axios.post(`${API}${endpoint}`, formData);
      if (view === 'login') {
        localStorage.setItem('user', JSON.stringify(res.data));
        setUser(res.data);
        setView('dashboard');
      } else {
        setView('login');
        alert('Registration successful! Please login.');
      }
    } catch (err: any) {
      setError(err.response?.data || 'Authentication failed');
    }
  };

  const logout = () => {
    localStorage.removeItem('user');
    setUser(null);
    setView('login');
  };

  const createCourse = async () => {
    if (!newCourseName) return;
    try {
      const config = { headers: { Authorization: `Bearer ${user?.token}` } };
      await axios.post(`${API}/courses`, { name: newCourseName }, config);
      setNewCourseName('');
      fetchData();
    } catch (err: any) {
      setError(err.response?.data || 'Failed to create course');
    }
  };

  const startSession = async (courseId: number) => {
    try {
      const config = { headers: { Authorization: `Bearer ${user?.token}` } };
      await axios.post(`${API}/sessions`, { course_id: courseId }, config);
      fetchData();
    } catch (err: any) {
      setError(err.response?.data || 'Failed to start session');
    }
  };

  const markAttendance = async (sessionId: number) => {
    try {
      const config = { headers: { Authorization: `Bearer ${user?.token}` } };
      await axios.post(`${API}/attendance/mark`, { session_id: sessionId }, config);
      alert('Attendance marked successfully!');
      fetchData();
    } catch (err: any) {
      setError(err.response?.data || 'Failed to mark attendance');
    }
  };

  const viewAttendance = async (course: any) => {
    try {
      const config = { headers: { Authorization: `Bearer ${user?.token}` } };
      const res = await axios.get(`${API}/attendance/${course.id}`, config);
      setAttendance(res.data);
      setSelectedCourse(course);
    } catch (err: any) {
      setError(err.response?.data || 'Failed to fetch attendance');
    }
  };

  if (view === 'login' || view === 'register') {
    return (
      <div className="container">
        <div className="card">
          <h2>{view === 'login' ? 'Login' : 'Register'}</h2>
          {error && <p className="error-msg">{error}</p>}
          <form onSubmit={handleAuth}>
            <div className="form-group">
              <label>Username</label>
              <input type="text" value={formData.username} onChange={e => setFormData({ ...formData, username: e.target.value })} required />
            </div>
            <div className="form-group">
              <label>Password</label>
              <input type="password" value={formData.password} onChange={e => setFormData({ ...formData, password: e.target.value })} required />
            </div>
            {view === 'register' && (
              <div className="form-group">
                <label>Role</label>
                <select value={formData.role} onChange={e => setFormData({ ...formData, role: e.target.value })}>
                  <option value="student">Student</option>
                  <option value="instructor">Instructor</option>
                </select>
              </div>
            )}
            <button type="submit">{view === 'login' ? 'Login' : 'Register'}</button>
            <button type="button" className="btn-secondary" onClick={() => setView(view === 'login' ? 'register' : 'login')}>
              Switch to {view === 'login' ? 'Register' : 'Login'}
            </button>
          </form>
        </div>
      </div>
    );
  }

  return (
    <div>
      <nav className="nav">
        <h1>Attendance Tracker</h1>
        <div>
          <span>{user?.role.toUpperCase()}</span>
          <button className="btn-secondary" onClick={logout}>Logout</button>
        </div>
      </nav>
      <div className="container">
        {error && <p className="error-msg">{error}</p>}
        
        {user?.role === 'instructor' ? (
          <div>
            <div className="card">
              <h3>Create New Course</h3>
              <div className="form-group">
                <input type="text" placeholder="Course Name" value={newCourseName} onChange={e => setNewCourseName(e.target.value)} />
                <button style={{ marginTop: '1rem' }} onClick={createCourse}>Add Course</button>
              </div>
            </div>

            <div className="card">
              <h3>My Courses</h3>
              {courses.map(c => (
                <div key={c.id} className="card" style={{ border: '1px solid #eee' }}>
                  <h4>{c.name}</h4>
                  <div style={{ marginTop: '1rem' }}>
                    <button onClick={() => startSession(c.id)}>Start Attendance Session</button>
                    <button className="btn-secondary" onClick={() => viewAttendance(c)}>View Attendance Records</button>
                  </div>
                </div>
              ))}
            </div>

            {selectedCourse && (
              <div className="card">
                <h3>Attendance for {selectedCourse.name}</h3>
                <table className="attendance-list">
                  <thead>
                    <tr>
                      <th>Student</th>
                      <th>Date</th>
                      <th>Status</th>
                    </tr>
                  </thead>
                  <tbody>
                    {attendance.map(a => (
                      <tr key={a.id}>
                        <td>{a.studentName}</td>
                        <td>{new Date(a.date).toLocaleString()}</td>
                        <td>{a.status}</td>
                      </tr>
                    ))}
                  </tbody>
                </table>
                <button className="btn-secondary" style={{ marginTop: '1rem' }} onClick={() => setSelectedCourse(null)}>Close</button>
              </div>
            )}
          </div>
        ) : (
          <div>
            <div className="card">
              <h3>Available Attendance Sessions</h3>
              {activeSessions.length === 0 && <p>No active sessions currently.</p>}
              {activeSessions.map(s => (
                <div key={s.id} className="card session-card" style={{ border: '1px solid #eee' }}>
                  <div>
                    <h4>{s.courseName}</h4>
                    <p>{new Date(s.date).toLocaleString()}</p>
                  </div>
                  <button onClick={() => markAttendance(s.id)}>Mark Present</button>
                </div>
              ))}
            </div>

            <div className="card">
              <h3>All Courses</h3>
              {courses.map(c => (
                <div key={c.id} style={{ padding: '0.5rem 0', borderBottom: '1px solid #eee' }}>
                  {c.name}
                </div>
              ))}
            </div>
          </div>
        )}
      </div>
    </div>
  );
}
