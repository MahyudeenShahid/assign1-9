import React from 'react';
import TaskItem from './TaskItem';

const TaskList = ({ tasks, deleteTask, editTask }) => {
  if (tasks.length === 0) {
    return (
      <div className="card">
        <h2>Your Tasks</h2>
        <p className="no-tasks">No tasks available. Add some above!</p>
      </div>
    );
  }

  return (
    <div className="card">
      <h2>Your Tasks</h2>
      <div className="task-list">
        {tasks.map((task) => (
          <TaskItem 
            key={task.id} 
            task={task} 
            deleteTask={deleteTask} 
            editTask={editTask} 
          />
        ))}
      </div>
    </div>
  );
};

export default TaskList;
