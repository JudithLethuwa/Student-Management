import React, { useState } from 'react';
import StudentForm from './components/StudentForm';
import StudentList from './components/StudentList';
import StudentProfile from './components/StudentProfile';

function App() {
  const [selectedId, setSelectedId] = useState(null);
  const [refreshKey, setRefreshKey] = useState(0);

  return (
    <div className="container">
      <h3 className="center">Student Registration & Management</h3>
      <div className="row">
        <div className="col s12 m6">
          <StudentForm onSaved={() => setRefreshKey(k => k + 1)} />
        </div>
        <div className="col s12 m6">
          <StudentList onSelect={id => setSelectedId(id)} refreshKey={refreshKey} />
        </div>
      </div>
      {selectedId && <StudentProfile id={selectedId} onClose={() => setSelectedId(null)} onUpdated={() => setRefreshKey(k => k + 1)} />}
    </div>
  );
}

export default App;