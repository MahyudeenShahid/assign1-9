import React, { useState, useEffect } from 'react';

const TaskForm = ({ addTask, updateTask, editingTask, setEditingTask }) => {
  const [taskName, setTaskName] = useState('');
  const [taskDescription, setTaskDescription] = useState('');

  // Update inputs if editing mode is activated
  useEffect(() => {
    if (editingTask) {
      setTaskName(editingTask.name);
      setTaskDescription(editingTask.description);
    } else {
      setTaskName('');
      setTaskDescription('');
    }
  }, [editingTask]);

  const handleSubmit = (e) => {
    e.preventDefault();
    if (!taskName.trim()) return;

    if (editingTask) {
      updateTask({ ...editingTask, name: taskName, description: taskDescription });
    } else {
      addTask({ name: taskName, description: taskDescription });
    }

    // Reset Form
    setTaskName('');
    setTaskDescription('');
  };

  const handleCancel = () => {
    setEditingTask(null);
    setTaskName('');
    setTaskDescription('');
  };

  return (
    <div className="card">
      <h2>{editingTask ? 'Edit Task' : 'Add New Task'}</h2>
      <form onSubmit={handleSubmit} className="task-form">
        <div className="form-group">
          <label>Task Name *</label>
          <input 
            type="text" 
            value={taskName} 
            onChange={(e) => setTaskName(e.target.value)} 
            placeholder="Enter task name" 
            required 
          />
        </div>
        <div className="form-group">
          <label>Description</label>
          <textarea 
            value={taskDescription} 
            onChange={(e) => setTaskDescription(e.target.value)} 
            placeholder="Enter task description" 
          />
        </div>
        <div className="button-group">
          <button type="submit" className="btn-primary">
            {editingTask ? 'Update Task' : 'Add Task'}
          </button>
          {editingTask && (
            <button type="button" className="btn-secondary" onClick={handleCancel}>
              Cancel
            </button>
          )}
        </div>
      </form>
    </div>
  );
};

export default TaskForm;
