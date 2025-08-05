const express = require('express');
const router = express.Router();
const User = require('../models/User');
const jwt = require('jsonwebtoken');

// Middleware to verify JWT
const authMiddleware = (req, res, next) => {
  const token = req.header('Authorization')?.split(' ')[1];
  if (!token) return res.status(401).json({ error: 'No token provided' });
  try {
    const decoded = jwt.verify(token, process.env.JWT_SECRET);
    req.userId = decoded.id;
    next();
  } catch (err) {
    res.status(401).json({ error: 'Invalid token' });
  }
};

// Get all tasks
router.get('/', authMiddleware, async (req, res) => {
  const user = await User.findById(req.userId);
  res.json(user.tasks);
});

// Add task
router.post('/', authMiddleware, async (req, res) => {
  const { text } = req.body;
  const user = await User.findById(req.userId);
  const newTask = {
    id: Date.now().toString(),
    text: text.trim(),
    completed: false,
    createdAt: new Date(),
    completedAt: null
  };
  user.tasks.push(newTask);
  await user.save();
  res.json(user.tasks);
});

// Toggle task completion
router.put('/:id/toggle', authMiddleware, async (req, res) => {
  const { id } = req.params;
  const user = await User.findById(req.userId);
  const task = user.tasks.find(t => t.id === id);
  if (task) {
    task.completed = !task.completed;
    task.completedAt = task.completed ? new Date() : null;
    await user.save();
    res.json(user.tasks);
  } else {
    res.status(404).json({ error: 'Task not found' });
  }
});

// Update task text
router.put('/:id', authMiddleware, async (req, res) => {
  const { id } = req.params;
  const { text } = req.body;
  const user = await User.findById(req.userId);
  const task = user.tasks.find(t => t.id === id);
  if (task) {
    task.text = text.trim();
    await user.save();
    res.json(user.tasks);
  } else {
    res.status(404).json({ error: 'Task not found' });
  }
});

// Delete task
router.delete('/:id', authMiddleware, async (req, res) => {
  const { id } = req.params;
  const user = await User.findById(req.userId);
  user.tasks = user.tasks.filter(t => t.id !== id);
  await user.save();
  res.json(user.tasks);
});

module.exports = router;
