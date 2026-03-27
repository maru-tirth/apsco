const db = require('../config/db');

const attendanceModel = {
  // Get today's record for a user
  getTodayRecord: async (userId) => {
    const result = await db.query(
      'SELECT * FROM attendance WHERE user_id = $1 AND date = CURRENT_DATE',
      [userId]
    );
    return result.rows[0] || null;
  },

  // Check in: create a new attendance record for today
  checkIn: async (userId) => {
    const result = await db.query(
      `INSERT INTO attendance (user_id, check_in, date)
       VALUES ($1, NOW(), CURRENT_DATE)
       RETURNING *`,
      [userId]
    );
    return result.rows[0];
  },

  // Check out: update check_out for today's record
  checkOut: async (userId) => {
    const result = await db.query(
      `UPDATE attendance
       SET check_out = NOW()
       WHERE user_id = $1 AND date = CURRENT_DATE AND check_out IS NULL
       RETURNING *`,
      [userId]
    );
    return result.rows[0] || null;
  },

  // Get all attendance for a specific user (history)
  getByUser: async (userId) => {
    const result = await db.query(
      'SELECT * FROM attendance WHERE user_id = $1 ORDER BY date DESC',
      [userId]
    );
    return result.rows;
  },

  // Get all attendance records with user info (for executives)
  getAll: async ({ date, userId } = {}) => {
    let query = `
      SELECT a.*, u.full_name, u.department
      FROM attendance a
      JOIN users u ON a.user_id = u.id
    `;
    const values = [];
    const conditions = [];

    if (date) {
      conditions.push(`a.date = $${values.length + 1}`);
      values.push(date);
    }
    if (userId) {
      conditions.push(`a.user_id = $${values.length + 1}`);
      values.push(userId);
    }

    if (conditions.length > 0) {
      query += ' WHERE ' + conditions.join(' AND ');
    }

    query += ' ORDER BY a.date DESC, u.full_name ASC';

    const result = await db.query(query, values);
    return result.rows;
  },
};

module.exports = attendanceModel;
