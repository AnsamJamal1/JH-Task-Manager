import React from 'react'

function TaskList({ tasks, onToggle, onDelete }) {
  if (tasks.length === 0) {
    return <p className="no-tasks">No tasks yet. Add one above!</p>;
  }

  return (
    <ul className="task-list">
      {tasks.map(task => (
        <li key={task._id} className={`task-item ${task.completed ? 'completed' : ''}`}>
          <span onClick={() => onToggle(task._id, task.completed)}>
            {task.title}
          </span>
          <button onClick={() => onDelete(task._id)} className="delete-btn">Delete</button>
        </li>
      ))}
    </ul>
  )

}

export default TaskList
