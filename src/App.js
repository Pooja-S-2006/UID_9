import React, { useState } from 'react';
import './App.css';

const STATUS = {
  TODO: 'To Do',
  IN_PROGRESS: 'In Progress',
  DONE: 'Done'
};

function App() {
  const [todos, setTodos] = useState([]);
  const [input, setInput] = useState('');
  const [statusFilter, setStatusFilter] = useState(STATUS.TODO);

  const addTodo = (e) => {
    e.preventDefault();
    if (input.trim() === '') return;
    
    setTodos([...todos, {
      id: Date.now(),
      text: input,
      status: STATUS.TODO,
      createdAt: new Date().toISOString()
    }]);
    setInput('');
  };

  const updateStatus = (id, newStatus) => {
    setTodos(todos.map(todo => 
      todo.id === id ? { ...todo, status: newStatus } : todo
    ));
  };

  const deleteTodo = (id) => {
    setTodos(todos.filter(todo => todo.id !== id));
  };

  const filteredTodos = todos.filter(todo => todo.status === statusFilter);

  const getStatusButtonClass = (status) => {
    return `status-button ${statusFilter === status ? 'active' : ''}`;
  };

  const getStatusIndicatorClass = (status) => {
    return `status-indicator ${status.toLowerCase().replace(' ', '-')}`;
  };

  return (
    <div className="app">
      <div className="todo-container">
        <h1>My To-Do List</h1>
        
        <form onSubmit={addTodo} className="todo-form">
          <input
            type="text"
            value={input}
            onChange={(e) => setInput(e.target.value)}
            placeholder="Add a new task..."
            className="todo-input"
          />
          <button type="submit" className="add-button">Add Task</button>
        </form>

        <div className="status-filter">
          {Object.values(STATUS).map(status => (
            <button
              key={status}
              className={getStatusButtonClass(status)}
              onClick={() => setStatusFilter(status)}
            >
              {status}
              <span className={getStatusIndicatorClass(status)} />
              <span className="task-count">
                ({todos.filter(t => t.status === status).length})
              </span>
            </button>
          ))}
        </div>

        <div className="todo-list">
          {filteredTodos.length > 0 ? (
            filteredTodos.map(todo => (
              <div key={todo.id} className="todo-item">
                <div className="todo-content">
                  <span className="todo-text">{todo.text}</span>
                  <div className="status-buttons">
                    {Object.values(STATUS).map(status => (
                      <button
                        key={status}
                        className={`status-option ${todo.status === status ? 'active' : ''}`}
                        onClick={() => updateStatus(todo.id, status)}
                        title={`Mark as ${status}`}
                      >
                        {status}
                      </button>
                    ))}
                  </div>
                </div>
                <button 
                  onClick={() => deleteTodo(todo.id)}
                  className="delete-button"
                  title="Delete task"
                >
                  ×
                </button>
              </div>
            ))
          ) : (
            <div className="empty-state">
              No tasks in {statusFilter.toLowerCase()}. Add a new task or check other statuses.
            </div>
          )}
        </div>
        
        {todos.length > 0 && (
          <div className="todo-stats">
            <div>Total tasks: {todos.length}</div>
            <div className="status-stats">
              {Object.values(STATUS).map(status => (
                <span key={status} className="stat-item">
                  <span className={getStatusIndicatorClass(status)} />
                  {status}: {todos.filter(t => t.status === status).length}
                </span>
              ))}
            </div>
          </div>
        )}
      </div>
    </div>
  );
}

export default App;
