import React, { useState, useEffect, useContext } from 'react';
import { Routes, Route, useNavigate } from 'react-router-dom';
import Header from './components/Header';
import TaskInput from './components/TaskInput';
import Stats from './components/Stats';
import TaskList from './components/TaskList';
import Login from './pages/Login';
import Register from './pages/Register';
import { AuthContext } from './context/AuthContext';
import axios from 'axios';
import './App.css';

const Home = () => {
  const { user, loading } = useContext(AuthContext);
  const navigate = useNavigate();
  const [tasks, setTasks] = useState([]);
  const [editingId, setEditingId] = useState(null);

  useEffect(() => {
    if (user) {
      const fetchTasks = async () => {
        try {
          const res = await axios.get('http://localhost:5000/api/tasks');
          setTasks(res.data);
        } catch (err) {
          console.error('Error fetching tasks:', err);
        }
      };
      fetchTasks();
    } else {
      setTasks([]); // Empty for guests
    }
  }, [user]);

  const addTask = async (text) => {
    if (!user) {
      navigate('/login');
      return;
    }
    try {
      const res = await axios.post('http://localhost:5000/api/tasks', { text });
      setTasks(res.data);
    } catch (err) {
      console.error('Error adding task:', err);
    }
  };

  const toggleTask = async (id) => {
    if (!user) return; // Guests can't interact
    try {
      const res = await axios.put(`http://localhost:5000/api/tasks/${id}/toggle`);
      setTasks(res.data);
    } catch (err) {
      console.error('Error toggling task:', err);
    }
  };

  const updateTask = async (id, newText) => {
    if (!user) return;
    try {
      const res = await axios.put(`http://localhost:5000/api/tasks/${id}`, { text: newText });
      setTasks(res.data);
      setEditingId(null);
    } catch (err) {
      console.error('Error updating task:', err);
    }
  };

  const deleteTask = async (id) => {
    if (!user) return;
    if (window.confirm('Are you sure you want to delete this task?')) {
      try {
        const res = await axios.delete(`http://localhost:5000/api/tasks/${id}`);
        setTasks(res.data);
      } catch (err) {
        console.error('Error deleting task:', err);
      }
    }
  };

  const getStats = () => {
    const total = tasks.length;
    const completed = tasks.filter(task => task.completed).length;
    const pending = total - completed;
    const completionRate = total > 0 ? Math.round((completed / total) * 100) : 0;
    return { total, completed, pending, completionRate };
  };

  if (loading) return <div>Loading...</div>;

  return (
    <div className="container">
      <Header />
      <div className="main-content">
        <div className="task-input-section">
          <TaskInput onAddTask={addTask} />
        </div>
        <Stats stats={getStats()} />
        <TaskList
          tasks={tasks}
          onToggleTask={toggleTask}
          onUpdateTask={updateTask}
          onDeleteTask={deleteTask}
          editingId={editingId}
          setEditingId={setEditingId}
        />
      </div>
    </div>
  );
};

function App() {
  return (
    <Routes>
      <Route path="/" element={<Home />} />
      <Route path="/login" element={<Login />} />
      <Route path="/register" element={<Register />} />
    </Routes>
  );
}

export default App;
