import React, { useState, useEffect } from 'react';
const endpoint = '/backend/list_students.php';

export default function StudentList({ onSelect, refreshKey }) {
  const [students, setStudents] = useState([]);
  const [search, setSearch] = useState('');

  useEffect(() => {
    fetchList();
  }, [refreshKey]);

  async function fetchList() {
    const url = endpoint + (search ? `?search=${encodeURIComponent(search)}` : '');
    const res = await fetch(url);
    const data = await res.json();
    setStudents(data.students || []);
  }

  async function handleDelete(id) {
    if (!window.confirm('Confirm delete this student?')) return;
    const res = await fetch('/backend/delete_student.php', {
      method: 'DELETE',
      body: JSON.stringify({id}),
      headers: {'Content-Type': 'application/json'}
    });
    const data = await res.json();
    if (res.ok) fetchList();
    else alert(data.error || 'Delete failed');
  }

  return (
    <div>
      <div className="card">
        <div className="card-content">
          <span className="card-title">Students</span>
          <div className="input-field">
            <input value={search} onChange={e=>setSearch(e.target.value)} />
            <button className="btn" onClick={fetchList} style={{marginLeft:8}}>Search</button>
          </div>
          <table className="highlight">
            <thead><tr><th>Name</th><th>Student ID</th><th>Course</th><th>Actions</th></tr></thead>
            <tbody>
              {students.map(s => (
                <tr key={s.id}>
                  <td>{s.full_name}</td>
                  <td>{s.student_id}</td>
                  <td>{s.course_of_study}</td>
                  <td>
                    <button className="btn-small" onClick={()=>onSelect(s.id)}>Profile</button>
                    <button className="btn-small red" style={{marginLeft:8}} onClick={()=>handleDelete(s.id)}>Delete</button>
                  </td>
                </tr>
              ))}
              {students.length===0 && <tr><td colSpan="4">No students</td></tr>}
            </tbody>
          </table>
        </div>
      </div>
    </div>
  );
}