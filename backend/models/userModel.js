const db = require('../config/db');

const userModel = {
  // Find user by email (used for login)
  findByEmail: async (email) => {
    const result = await db.query('SELECT * FROM users WHERE email = $1', [email]);
    return result.rows[0] || null;
  },

  // Find user by ID (strip password)
  findById: async (id) => {
    const result = await db.query(
      'SELECT id, full_name, email, role, department, phone, created_at FROM users WHERE id = $1',
      [id]
    );
    return result.rows[0] || null;
  },

  // Create a new user (password already hashed by controller)
  createUser: async ({ full_name, email, password, role, department, phone }) => {
    const result = await db.query(
      `INSERT INTO users (full_name, email, password, role, department, phone)
       VALUES ($1, $2, $3, $4, $5, $6)
       RETURNING id, full_name, email, role, department, phone, created_at`,
      [full_name, email, password, role || 'employee', department || null, phone || null]
    );
    return result.rows[0];
  },

  // Get all users (executives use this)
  getAllUsers: async () => {
    const result = await db.query(
      'SELECT id, full_name, email, role, department, phone, created_at FROM users ORDER BY created_at DESC'
    );
    return result.rows;
  },

  // Partial update user
  updateUser: async (id, fields) => {
    const allowed = ['full_name', 'department', 'phone'];
    const updates = [];
    const values = [];
    let idx = 1;

    for (const key of allowed) {
      if (fields[key] !== undefined) {
        updates.push(`${key} = $${idx++}`);
        values.push(fields[key]);
      }
    }

    if (updates.length === 0) return null;

    values.push(id);
    const result = await db.query(
      `UPDATE users SET ${updates.join(', ')} WHERE id = $${idx}
       RETURNING id, full_name, email, role, department, phone, created_at`,
      values
    );
    return result.rows[0];
  },
};

module.exports = userModel;
