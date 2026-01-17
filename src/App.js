import React, { useState, useEffect } from 'react'
import './App.css'

function App() {
  const [task, setTask] = useState("");
  const [list, setList] = useState([]);
  const [loading, setLoading] = useState(false);

  // Fetch todos from backend on component mount
  useEffect(() => {
    fetchTodos();
  }, []);

  const fetchTodos = async () => {
    try {
      const response = await fetch('http://localhost:5000/api/todos');
      const todos = await response.json();
      setList(todos);
    } catch (error) {
      console.error('Error fetching todos:', error);
    }
  };

  const addTask = async () => {
    if (task.trim() === "") return;
    setLoading(true);
    try {
      const response = await fetch('http://localhost:5000/api/todos', {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
        },
        body: JSON.stringify({ text: task }),
      });
      const newTodo = await response.json();
      setList([...list, newTodo]);
      setTask("");
    } catch (error) {
      console.error('Error adding todo:', error);
    } finally {
      setLoading(false);
    }
  };

  const toggleComplete = async (id) => {
    try {
      const response = await fetch(`http://localhost:5000/api/todos/${id}`, {
        method: 'PUT',
      });
      const updatedTodo = await response.json();
      setList(list.map(todo => todo._id === id ? updatedTodo : todo));
    } catch (error) {
      console.error('Error updating todo:', error);
    }
  };

  const deleteTask = async (id) => {
    try {
      await fetch(`http://localhost:5000/api/todos/${id}`, {
        method: 'DELETE',
      });
      setList(list.filter(todo => todo._id !== id));
    } catch (error) {
      console.error('Error deleting todo:', error);
    }
  };

  return (
    <div className="App">
      <h1>Todo App</h1>
      Tasks: <input
        type="text"
        placeholder="Enter your task here"
        value={task}
        onChange={(e) => setTask(e.target.value)}
      />
      <button onClick={addTask} disabled={loading}>
        {loading ? 'Adding...' : 'Add Task'}
      </button>
      <hr />

      <ul>
        {list.length === 0 ? (
          <p>No tasks added yet</p>
        ) : (
          list.map((todo) => (
            <li key={todo._id}>
              <span
                style={{
                  textDecoration: todo.completed ? 'line-through' : 'none',
                  cursor: 'pointer'
                }}
                onClick={() => toggleComplete(todo._id)}
              >
                {todo.text}
              </span>
              <button onClick={() => deleteTask(todo._id)}>❌</button>
            </li>
          ))
        )}
      </ul>
    </div>
  );
}

export default App;
