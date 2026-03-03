import React, { useState } from 'react';

const endpoint = '/backend/create_student.php'; // adjust path if needed

export default function StudentForm({ onSaved }) {
  const [form, setForm] = useState({
    full_name:'', student_id:'', email:'', dob:'', course_of_study:'', enrollment_date:''
  });
  const [msgs, setMsgs] = useState(null);

  const handle = e => {
    const { name, value } = e.target;
    setForm(f => ({...f, [name]: value}));
  };

  const submit = async (ev) => {
    ev.preventDefault();
    setMsgs(null);
    // client-side validation simple
    if (form.full_name.length < 3) { setMsgs(['Full name must be at least 3 chars']); return; }
    if (!form.email.includes('@')) { setMsgs(['Invalid email']); return; }

    const body = new URLSearchParams(form);
    const res = await fetch(endpoint, { method: 'POST', body });
    const data = await res.json();
    if (res.ok) {
      setMsgs(['Saved successfully']);
      setForm({ full_name:'', student_id:'', email:'', dob:'', course_of_study:'', enrollment_date:''});
      if (onSaved) onSaved();
    } else {
      setMsgs(data.errors || [data.error] || ['Unknown error']);
    }
  };

  return (
    <div className="card">
      <div className="card-content">
        <span className="card-title">Register Student (Admin)</span>
        <form onSubmit={submit}>
          <div className="input-field"><input name="full_name" value={form.full_name} onChange={handle}/><label className={form.full_name ? 'active':''}>Full Name</label></div>
          <div className="input-field"><input name="student_id" value={form.student_id} onChange={handle}/><label className={form.student_id ? 'active':''}>Student ID</label></div>
          <div className="input-field"><input name="email" value={form.email} onChange={handle}/><label className={form.email ? 'active':''}>Email</label></div>
          <div className="input-field"><input type="date" name="dob" value={form.dob} onChange={handle}/><label className={form.dob ? 'active':''}>Date of Birth</label></div>
          <div className="input-field"><input name="course_of_study" value={form.course_of_study} onChange={handle}/><label className={form.course_of_study ? 'active':''}>Course of Study</label></div>
          <div className="input-field"><input type="date" name="enrollment_date" value={form.enrollment_date} onChange={handle}/><label className={form.enrollment_date ? 'active':''}>Enrollment Date</label></div>
          <button className="btn waves-effect waves-light" type="submit">Save</button>
        </form>
        {msgs && msgs.map((m,i)=> <p key={i}>{m}</p>)}
      </div>
    </div>
  );
}