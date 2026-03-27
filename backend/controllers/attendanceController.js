const attendanceModel = require('../models/attendanceModel');

// POST /api/attendance/checkin
const checkIn = async (req, res, next) => {
  try {
    const userId = req.user.id;

    const existing = await attendanceModel.getTodayRecord(userId);
    if (existing) {
      return res.status(400).json({ success: false, message: 'Already checked in today' });
    }

    const record = await attendanceModel.checkIn(userId);
    res.status(201).json({ success: true, message: 'Checked in successfully', record });
  } catch (err) {
    next(err);
  }
};

// PUT /api/attendance/checkout
const checkOut = async (req, res, next) => {
  try {
    const userId = req.user.id;

    const today = await attendanceModel.getTodayRecord(userId);
    if (!today) {
      return res.status(400).json({ success: false, message: 'No check-in record found for today' });
    }
    if (today.check_out) {
      return res.status(400).json({ success: false, message: 'Already checked out today' });
    }

    const record = await attendanceModel.checkOut(userId);
    res.json({ success: true, message: 'Checked out successfully', record });
  } catch (err) {
    next(err);
  }
};

// GET /api/attendance/today
const getToday = async (req, res, next) => {
  try {
    const record = await attendanceModel.getTodayRecord(req.user.id);
    res.json({ success: true, record: record || null });
  } catch (err) {
    next(err);
  }
};

// GET /api/attendance/me
const getMyHistory = async (req, res, next) => {
  try {
    const records = await attendanceModel.getByUser(req.user.id);
    res.json({ success: true, records });
  } catch (err) {
    next(err);
  }
};

// GET /api/attendance — executive/admin
const getAll = async (req, res, next) => {
  try {
    const { date, userId } = req.query;
    const records = await attendanceModel.getAll({ date, userId });
    res.json({ success: true, records });
  } catch (err) {
    next(err);
  }
};

module.exports = { checkIn, checkOut, getToday, getMyHistory, getAll };
