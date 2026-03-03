import React, { useEffect, useState } from 'react';

export default function StudentProfile({ id, onClose, onUpdated }) {
  const [student, setStudent] = useState(null);
  const [editing, setEditing] = useState(false);
  const [form, setForm] = useState({});

  useEffect(() => {
    fetch(`/backend/get_student.php?id=${id}`).then(r=>r.json()).then(d=>setStudent(d.student));
  }, [id]);

  useEffect(() => { if (student) setForm({...student}); }, [student]);

  function handle(e) { setForm(f => ({...f, [e.target.name]: e.target.value})); }

  async function save(e) {
    e.preventDefault();
    const body = new FormData();
    Object.keys(form).forEach(k=> body.append(k, form[k]));
    const res = await fetch('/backend/update_student.php', { method:'POST', body });
    if (res.ok) { onUpdated && onUpdated(); setEditing(false); alert('Updated'); }
    else { const d = await res.json(); alert(d.errors ? d.errors.join('\n') : d.error); }
  }

  if (!student) return <div>Loading...</div>;

  const statusMap = {1:'Active',2:'Probation',3:'Graduated',4:'Withdrawn'};

  return (
    <div className="card">
      <div className="card-content">
        <h5>Profile: {student.full_name}</h5>
        {!editing ? (
          <div>
            <p><strong>Student ID:</strong> {student.student_id}</p>
            <p><strong>Email:</strong> {student.email}</p>
            <p><strong>DOB:</strong> {student.dob}</p>
            <p><strong>Course:</strong> {student.course_of_study}</p>
            <p><strong>Enrollment:</strong> {student.enrollment_date}</p>
            <p><strong>Status:</strong> {statusMap[student.academic_status]}</p>
            <button className="btn" onClick={()=>setEditing(true)}>Edit</button>
            <button className="btn grey" onClick={onClose} style={{marginLeft:8}}>Close</button>
          </div>
        ) : (
          <form onSubmit={save}>
            <div className="input-field"><input name="full_name" value={form.full_name||''} onChange={handle}/></div>
            <div className="input-field"><input name="email" value={form.email||''} onChange={handle}/></div>
            <div className="input-field"><input type="date" name="dob" value={form.dob||''} onChange={handle}/></div>
            <div className="input-field"><input name="course_of_study" value={form.course_of_study||''} onChange={handle}/></div>
            <div className="input-field"><input type="date" name="enrollment_date" value={form.enrollment_date||''} onChange={handle}/></div>
            <div className="input-field">
              <select name="academic_status" value={form.academic_status} onChange={handle}>
                <option value="1">Active</option>
                <option value="2">Probation</option>
                <option value="3">Graduated</option>
                <option value="4">Withdrawn</option>
              </select>
            </div>
            <button className="btn" type="submit">Save</button>
            <button className="btn grey" type="button" onClick={()=>setEditing(false)} style={{marginLeft:8}}>Cancel</button>
          </form>
        )}
      </div>
    </div>
  );
}