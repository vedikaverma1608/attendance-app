import React, { useState, useEffect } from 'react';
import './App.css';

function App() {
  const [students, setStudents] = useState([]);
  const [loading, setLoading] = useState(true);
  const [filter, setFilter] = useState('all');
  const [sortBy, setSortBy] = useState('name');
  const [showLowAttendance, setShowLowAttendance] = useState(false);

  useEffect(() => {
    fetch('https://jsonplaceholder.typicode.com/users')
      .then(response => response.json())
      .then(data => {
        const studentData = data.map(user => ({
          id: user.id,
          name: user.name,
          email: user.email,
          attendance: Math.floor(Math.random() * 41) + 59
        }));
        setStudents(studentData);
        setLoading(false);
      });
  }, []);

  const getFilteredStudents = () => {
    let result = students.filter(student => {
      if (showLowAttendance) return student.attendance < 75;
      if (filter === 'all') return true;
      if (filter === 'present') return student.attendance >= 75;
      return student.attendance < 75;
    });

    if (sortBy === 'attendance') {
      return result.sort((a, b) => b.attendance - a.attendance);
    }
    return result.sort((a, b) => a.name.localeCompare(b.name));
  };

  const filteredStudents = getFilteredStudents();

  if (loading) {
    return <div className="loading">Loading...</div>;
  }

  return (
    <div className="App">
      <h1>🎓 Student Attendance Viewer</h1>
      
      <div className="controls">
        <div className="filter-buttons">
          <button className={filter === 'all' ? 'active' : ''} onClick={() => setFilter('all')}>
            All
          </button>
          <button className={filter === 'present' ? 'active' : ''} onClick={() => setFilter('present')}>
            Present
          </button>
          <button className={filter === 'absent' ? 'active' : ''} onClick={() => setFilter('absent')}>
            Absent
          </button>
        </div>

        <div className="sort-buttons">
          <button className={sortBy === 'name' ? 'active' : ''} onClick={() => setSortBy('name')}>
            📝 Name
          </button>
          <button className={sortBy === 'attendance' ? 'active' : ''} onClick={() => setSortBy('attendance')}>
            📊 Attendance
          </button>
        </div>

        <label className="toggle">
          <input 
            type="checkbox" 
            checked={showLowAttendance}
            onChange={(e) => setShowLowAttendance(e.target.checked)}
          />
          🚨 Low Attendance Only
        </label>
      </div>

      <div className="students">
        {filteredStudents.map(student => (
          <div 
            key={student.id} 
            className={`student-card ${student.attendance < 75 ? 'low' : ''}`}
            onClick={() => alert(`Selected: ${student.name} (${student.attendance}%)`)}
          >
            <h3>{student.name}</h3>
            <p>{student.email}</p>
            <div className="attendance">
              <span>{student.attendance}%</span>
              <span className={student.attendance >= 75 ? 'good' : 'bad'}>
                {student.attendance >= 75 ? '✅ Good' : '⚠️ Low'}
              </span>
            </div>
          </div>
        ))}
      </div>

      {filteredStudents.length === 0 && (
        <div className="empty">😔 No students found - try different filters!</div>
      )}
    </div>
  );
}

export default App;


