const taskModel = require('../models/taskModel');

// POST /api/tasks — executive/admin
const createTask = async (req, res, next) => {
  try {
    const { title, description, assigned_to, location, deadline, priority } = req.body;

    if (!title || !assigned_to) {
      return res.status(400).json({ success: false, message: 'Title and assigned employee are required' });
    }

    const task = await taskModel.createTask({
      title,
      description,
      assigned_to,
      assigned_by: req.user.id,
      location,
      deadline,
      priority,
    });

    res.status(201).json({ success: true, message: 'Task created', task });
  } catch (err) {
    next(err);
  }
};

// GET /api/tasks — executive/admin
const getAllTasks = async (req, res, next) => {
  try {
    const { status, assignedTo } = req.query;
    const tasks = await taskModel.getAllTasks({ status, assignedTo });
    res.json({ success: true, tasks });
  } catch (err) {
    next(err);
  }
};

// GET /api/tasks/me — employee
const getMyTasks = async (req, res, next) => {
  try {
    const tasks = await taskModel.getTasksByUser(req.user.id);
    res.json({ success: true, tasks });
  } catch (err) {
    next(err);
  }
};

// GET /api/tasks/:id
const getTaskById = async (req, res, next) => {
  try {
    const task = await taskModel.getById(req.params.id);
    if (!task) {
      return res.status(404).json({ success: false, message: 'Task not found' });
    }
    res.json({ success: true, task });
  } catch (err) {
    next(err);
  }
};

// PUT /api/tasks/:id — executive/admin full update
const updateTask = async (req, res, next) => {
  try {
    const task = await taskModel.getById(req.params.id);
    if (!task) {
      return res.status(404).json({ success: false, message: 'Task not found' });
    }

    const updated = await taskModel.updateTask(req.params.id, req.body);
    res.json({ success: true, task: updated });
  } catch (err) {
    next(err);
  }
};

// PATCH /api/tasks/:id/status — employee status update only
const updateTaskStatus = async (req, res, next) => {
  try {
    const { status } = req.body;
    const validStatuses = ['pending', 'in_progress', 'completed'];

    if (!status || !validStatuses.includes(status)) {
      return res.status(400).json({ success: false, message: 'Valid status required: pending, in_progress, completed' });
    }

    const task = await taskModel.getById(req.params.id);
    if (!task) {
      return res.status(404).json({ success: false, message: 'Task not found' });
    }

    // Employees can only update tasks assigned to them
    if (req.user.role === 'employee' && task.assigned_to !== req.user.id) {
      return res.status(403).json({ success: false, message: 'You can only update your own tasks' });
    }

    const updated = await taskModel.updateStatus(req.params.id, status);
    res.json({ success: true, task: updated });
  } catch (err) {
    next(err);
  }
};

// DELETE /api/tasks/:id — admin only
const deleteTask = async (req, res, next) => {
  try {
    const task = await taskModel.getById(req.params.id);
    if (!task) {
      return res.status(404).json({ success: false, message: 'Task not found' });
    }
    await taskModel.deleteTask(req.params.id);
    res.json({ success: true, message: 'Task deleted' });
  } catch (err) {
    next(err);
  }
};

module.exports = { createTask, getAllTasks, getMyTasks, getTaskById, updateTask, updateTaskStatus, deleteTask };
