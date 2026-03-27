const db = require('../config/db');

const taskModel = {
  // Create a new task
  createTask: async ({ title, description, assigned_to, assigned_by, location, deadline, priority }) => {
    const result = await db.query(
      `INSERT INTO tasks (title, description, assigned_to, assigned_by, location, deadline, priority)
       VALUES ($1, $2, $3, $4, $5, $6, $7)
       RETURNING *`,
      [title, description || null, assigned_to, assigned_by, location || null, deadline || null, priority || 'medium']
    );
    return result.rows[0];
  },

  // Get all tasks assigned to a specific employee
  getTasksByUser: async (userId) => {
    const result = await db.query(
      `SELECT t.*, u.full_name AS assigned_by_name
       FROM tasks t
       LEFT JOIN users u ON t.assigned_by = u.id
       WHERE t.assigned_to = $1
       ORDER BY t.created_at DESC`,
      [userId]
    );
    return result.rows;
  },

  // Get all tasks (executive view) with employee names
  getAllTasks: async ({ status, assignedTo } = {}) => {
    let query = `
      SELECT t.*,
             ae.full_name AS assigned_to_name,
             ab.full_name AS assigned_by_name
      FROM tasks t
      LEFT JOIN users ae ON t.assigned_to = ae.id
      LEFT JOIN users ab ON t.assigned_by = ab.id
    `;
    const values = [];
    const conditions = [];

    if (status) {
      conditions.push(`t.status = $${values.length + 1}`);
      values.push(status);
    }
    if (assignedTo) {
      conditions.push(`t.assigned_to = $${values.length + 1}`);
      values.push(assignedTo);
    }

    if (conditions.length > 0) {
      query += ' WHERE ' + conditions.join(' AND ');
    }

    query += ' ORDER BY t.created_at DESC';

    const result = await db.query(query, values);
    return result.rows;
  },

  // Get single task by ID
  getById: async (id) => {
    const result = await db.query(
      `SELECT t.*,
              ae.full_name AS assigned_to_name,
              ab.full_name AS assigned_by_name
       FROM tasks t
       LEFT JOIN users ae ON t.assigned_to = ae.id
       LEFT JOIN users ab ON t.assigned_by = ab.id
       WHERE t.id = $1`,
      [id]
    );
    return result.rows[0] || null;
  },

  // Full update by executive
  updateTask: async (id, { title, description, assigned_to, location, deadline, priority }) => {
    const result = await db.query(
      `UPDATE tasks
       SET title = $1, description = $2, assigned_to = $3,
           location = $4, deadline = $5, priority = $6
       WHERE id = $7
       RETURNING *`,
      [title, description || null, assigned_to, location || null, deadline || null, priority, id]
    );
    return result.rows[0] || null;
  },

  // Status-only update by employee
  updateStatus: async (id, status) => {
    const result = await db.query(
      `UPDATE tasks SET status = $1 WHERE id = $2 RETURNING *`,
      [status, id]
    );
    return result.rows[0] || null;
  },

  // Delete task
  deleteTask: async (id) => {
    await db.query('DELETE FROM tasks WHERE id = $1', [id]);
  },
};

module.exports = taskModel;
