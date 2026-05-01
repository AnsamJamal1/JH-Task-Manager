import React, { useState, useEffect } from 'react'
import api from './api'
import TaskForm from './components/TaskForm'
import TaskList from './components/TaskList'
import './App.css'

function App() {
  const [tasks, setTasks] = useState([])
  const [loading, setLoading] = useState(true)
  const [error, setError] = useState('')
  const [filter, setFilter] = useState('all')

  useEffect(() => {
    fetchTasks();
  }, [])
  const fetchTasks = async () => {
    try {
      const response = await api.get('/');
      setTasks(response.data);
      setError('');
    } catch (err) {
      setError('Failed to load tasks');
      console.error(err);
    } finally {
      setLoading(false);
    }
  }

  const addTask = async (title) => {
    try {
      const response = await api.post('/', { title });
      setTasks([response.data, ...tasks]);
      setError('');
    } catch (err) {
      setError('Failed to add task');
      console.error(err);
    }
  }

  const toggleTask = async (id, currentStatus) => {
    try {
      const response = await api.put(`/${id}`, { completed: !currentStatus });
      setTasks(tasks.map(task => task._id === id ? response.data : task));
      setError('');
    } catch (err) {
      setError('Failed to update task');
      console.error(err);
    }
  }

  const deleteTask = async (id) => {
    if (window.confirm('Are you sure you want to delete this task?')){
      try {
      await api.delete(`/${id}`);
      setTasks(tasks.filter(task => task._id !== id));
      setError('');
    } catch (err) {
      setError('Failed to delete task');
      console.error(err);
    }
  }
}
    

  const getFilteredTasks = () => {
  if (filter === 'done') return tasks.filter(task => task.completed === true);
  if (filter === 'pending') return tasks.filter(task => task.completed === false);
  return tasks;
}

  if (loading) return <div className="loading">Loading tasks...</div>
  return (
    <div className="app">
      <h1>Task Manager</h1>
      {error && <div className="error">{error}</div>}
      <TaskForm onAdd={addTask} />
      <div className="filter-buttons">
        <button onClick={() => setFilter('all')} className={filter === 'all' ? 'active' : ''}>All</button>
        <button onClick={() => setFilter('done')} className={filter === 'done' ? 'active' : ''}>Done</button>
        <button onClick={() => setFilter('pending')} className={filter === 'pending' ? 'active' : ''}>Pending</button>
      </div>
      <TaskList tasks={getFilteredTasks()} onToggle={toggleTask} onDelete={deleteTask} />
    </div>
  )
}

export default App
