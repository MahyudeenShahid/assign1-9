// StudentForm.jsx
import React, { useState } from 'react';

const StudentForm = ({ addStudent, editStudent, currentStudent, setCurrentStudent }) => {
  const [student, setStudent] = useState(currentStudent || { name: '', email: '', course: '' });
  const [error, setError] = useState('');

  const handleChange = (e) => {
    const { name, value } = e.target;
    setStudent({ ...student, [name]: value });
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    if (!student.name.trim() || !student.email.trim() || !student.course.trim()) {
      setError('All fields are required!');
      return;
    }
    setError('');

    if (currentStudent) {
      editStudent(student);
    } else {
      addStudent({ ...student, id: Date.now().toString() });
    }
    setStudent({ name: '', email: '', course: '' });
  };

  const handleCancel = () => {
    setStudent({ name: '', email: '', course: '' });
    setCurrentStudent(null);
    setError('');
  };

  return (
    <div className="form-container card">
      <h2>{currentStudent ? 'Edit Student' : 'Add New Student'}</h2>
      {error && <p className="error">{error}</p>}
      <form onSubmit={handleSubmit}>
        <div className="form-group">
          <label>Name:</label>
          <input
            type="text"
            name="name"
            value={student.name}
            onChange={handleChange}
            placeholder="Student Name"
          />
        </div>
        <div className="form-group">
          <label>Email:</label>
          <input
            type="email"
            name="email"
            value={student.email}
            onChange={handleChange}
            placeholder="Student Email"
          />
        </div>
        <div className="form-group">
          <label>Course:</label>
          <input
            type="text"
            name="course"
            value={student.course}
            onChange={handleChange}
            placeholder="Course"
          />
        </div>
        <div className="form-actions">
          <button type="submit" className="btn-primary">
            {currentStudent ? 'Update' : 'Add'}
          </button>
          {currentStudent && (
            <button type="button" onClick={handleCancel} className="btn-secondary">
              Cancel
            </button>
          )}
        </div>
      </form>
    </div>
  );
};

export default StudentForm;
