import React, { useState } from 'react';
import TaskList from './components/TaskList';
import TaskForm from './components/TaskForm';
import './App.css';

function App() {
  const [tasks, setTasks] = useState([]);
  const [editingTask, setEditingTask] = useState(null);

  // Add Task
  const addTask = (task) => {
    setTasks([...tasks, { ...task, id: Date.now().toString() }]);
  };

  // Update Task
  const updateTask = (updatedTask) => {
    setTasks(tasks.map((task) => (task.id === updatedTask.id ? updatedTask : task)));
    setEditingTask(null);
  };

  // Delete Task
  const deleteTask = (id) => {
    setTasks(tasks.filter((task) => task.id !== id));
    if (editingTask && editingTask.id === id) {
      setEditingTask(null);
    }
  };

  // Set Task to Edit
  const editTask = (task) => {
    setEditingTask(task);
  };

  return (
    <div className="app-container">
      <header className="header">
        <h1>Task Management App</h1>
      </header>
      <main className="main-content">
        <TaskForm 
          addTask={addTask} 
          updateTask={updateTask} 
          editingTask={editingTask} 
          setEditingTask={setEditingTask} 
        />
        <TaskList 
          tasks={tasks} 
          deleteTask={deleteTask} 
          editTask={editTask} 
        />
      </main>
    </div>
  );
}

export default App;
