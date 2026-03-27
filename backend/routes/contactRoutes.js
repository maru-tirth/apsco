const express = require('express');
const router = express.Router();
const { submitMessage, getMessages } = require('../controllers/contactController');
const auth = require('../middleware/auth');
const roleGuard = require('../middleware/roleGuard');

router.post('/', submitMessage);
router.get('/', auth, roleGuard('admin'), getMessages);

module.exports = router;
