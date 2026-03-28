import React, { useState } from 'react';
import StudentForm from './components/StudentForm';
import StudentList from './components/StudentList';
import './App.css';

function App() {
  const [students, setStudents] = useState([]);
  const [currentStudent, setCurrentStudent] = useState(null);

  const addStudent = (student) => {
    setStudents([...students, student]);
  };

  const editStudent = (updatedStudent) => {
    setStudents(
      students.map((student) =>
        student.id === updatedStudent.id ? updatedStudent : student
      )
    );
    setCurrentStudent(null);
  };

  const deleteStudent = (id) => {
    setStudents(students.filter((student) => student.id !== id));
    if (currentStudent && currentStudent.id === id) {
      setCurrentStudent(null);
    }
  };

  const changeCurrentStudent = (student) => {
    setCurrentStudent(student);
  };

  return (
    <div className="app-container">
      <header className="header">
        <h1>Student Record Management System</h1>
      </header>
      <main className="main-content">
        <StudentForm
          key={currentStudent ? currentStudent.id : 'new'}
          addStudent={addStudent}
          editStudent={editStudent}
          currentStudent={currentStudent}
          setCurrentStudent={setCurrentStudent}
        />
        <StudentList
          students={students}
          deleteStudent={deleteStudent}
          changeCurrentStudent={changeCurrentStudent}
        />
      </main>
    </div>
  );
}

export default App;
