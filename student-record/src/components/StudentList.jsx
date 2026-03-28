import React from 'react';

const StudentList = ({ students, deleteStudent, changeCurrentStudent }) => {
  if (students.length === 0) {
    return (
      <div className="list-container card">
        <h2>Student Records</h2>
        <p>No records found. Please add some.</p>
      </div>
    );
  }

  return (
    <div className="list-container card">
      <h2>Student Records</h2>
      <table>
        <thead>
          <tr>
            <th>Name</th>
            <th>Email</th>
            <th>Course</th>
            <th>Actions</th>
          </tr>
        </thead>
        <tbody>
          {students.map((student) => (
            <tr key={student.id}>
              <td>{student.name}</td>
              <td>{student.email}</td>
              <td>{student.course}</td>
              <td>
                <button
                  className="btn-edit"
                  onClick={() => changeCurrentStudent(student)}
                >
                  Edit
                </button>
                <button
                  className="btn-delete"
                  onClick={() => deleteStudent(student.id)}
                >
                  Delete
                </button>
              </td>
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
};

export default StudentList;
