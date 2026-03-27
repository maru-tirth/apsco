const contactModel = require('../models/contactModel');

// POST /api/contact — public
const submitMessage = async (req, res, next) => {
  try {
    const { name, email, phone, company_name, message } = req.body;

    if (!name || !email || !message) {
      return res.status(400).json({ success: false, message: 'Name, email, and message are required' });
    }

    const record = await contactModel.create({ name, email, phone, company_name, message });
    res.status(201).json({ success: true, message: 'Message received. We will get back to you shortly!', record });
  } catch (err) {
    next(err);
  }
};

// GET /api/contact — admin only
const getMessages = async (req, res, next) => {
  try {
    const messages = await contactModel.getAll();
    res.json({ success: true, messages });
  } catch (err) {
    next(err);
  }
};

module.exports = { submitMessage, getMessages };
