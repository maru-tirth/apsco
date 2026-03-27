const express = require('express');
const router = express.Router();
const {
  createTask,
  getAllTasks,
  getMyTasks,
  getTaskById,
  updateTask,
  updateTaskStatus,
  deleteTask,
} = require('../controllers/taskController');
const auth = require('../middleware/auth');
const roleGuard = require('../middleware/roleGuard');

// Employee: view own tasks — must be before /:id
router.get('/me', auth, roleGuard('employee'), getMyTasks);

// Executive/Admin: all tasks
router.get('/', auth, roleGuard('executive', 'admin'), getAllTasks);
router.post('/', auth, roleGuard('executive', 'admin'), createTask);

// Shared: task by ID
router.get('/:id', auth, getTaskById);

// Executive/Admin: full update
router.put('/:id', auth, roleGuard('executive', 'admin'), updateTask);

// Employee: status update only
router.patch('/:id/status', auth, updateTaskStatus);

// Admin: delete
router.delete('/:id', auth, roleGuard('admin'), deleteTask);

module.exports = router;
