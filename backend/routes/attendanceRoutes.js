const express = require('express');
const router = express.Router();
const {
  checkIn,
  checkOut,
  getToday,
  getMyHistory,
  getAll,
} = require('../controllers/attendanceController');
const auth = require('../middleware/auth');
const roleGuard = require('../middleware/roleGuard');

// Employee routes — specific paths before /:id
router.post('/checkin', auth, roleGuard('employee'), checkIn);
router.put('/checkout', auth, roleGuard('employee'), checkOut);
router.get('/today', auth, roleGuard('employee'), getToday);
router.get('/me', auth, roleGuard('employee'), getMyHistory);

// Executive/Admin routes
router.get('/', auth, roleGuard('executive', 'admin'), getAll);

module.exports = router;
