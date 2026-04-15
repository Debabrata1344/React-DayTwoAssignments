import React, { useState } from 'react';
import './TodoList.css';

const TodoList = () => {
  // Initializing state with an array of 4 tasks
  const [tasks, setTasks] = useState([
    { id: 1, text: "Learn React " },
    { id: 2, text: "Build  App" },
    { id: 3, text: "Deploy App" },
    { id: 4, text: "Complete Todo UI" }
  ]);

  return (
    <div className="todo-container">
      <h2 className="todo-title">My TODO List</h2>
      <ul className="task-list">
        {tasks.map((task) => (
          <li key={task.id} className="task-item">
            <span>{task.text}</span>
            <button className="delete-btn">Delete</button>
          </li>
        ))}
      </ul>
    </div>
  );
};

export default TodoList;
