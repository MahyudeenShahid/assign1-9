import React from 'react';

const TaskItem = ({ task, deleteTask, editTask }) => {
  return (
    <div className="task-item">
      <div className="task-content">
        <h3>{task.name}</h3>
        {task.description && <p>{task.description}</p>}
      </div>
      <div className="task-actions">
        <button className="btn-edit" onClick={() => editTask(task)}>Edit</button>
        <button className="btn-delete" onClick={() => deleteTask(task.id)}>Delete</button>
      </div>
    </div>
  );
};

export default TaskItem;
