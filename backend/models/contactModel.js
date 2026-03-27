const db = require('../config/db');

const contactModel = {
  // Save a contact form submission
  create: async ({ name, email, phone, company_name, message }) => {
    const result = await db.query(
      `INSERT INTO contact_messages (name, email, phone, company_name, message)
       VALUES ($1, $2, $3, $4, $5)
       RETURNING *`,
      [name, email, phone || null, company_name || null, message]
    );
    return result.rows[0];
  },

  // Get all messages (admin only)
  getAll: async () => {
    const result = await db.query(
      'SELECT * FROM contact_messages ORDER BY submitted_at DESC'
    );
    return result.rows;
  },
};

module.exports = contactModel;
