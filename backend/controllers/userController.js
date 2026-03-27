const userModel = require('../models/userModel');

// GET /api/users — executive/admin only
const getAllUsers = async (req, res, next) => {
  try {
    const users = await userModel.getAllUsers();
    res.json({ success: true, users });
  } catch (err) {
    next(err);
  }
};

// GET /api/users/:id
const getUserById = async (req, res, next) => {
  try {
    const user = await userModel.findById(req.params.id);
    if (!user) {
      return res.status(404).json({ success: false, message: 'User not found' });
    }
    res.json({ success: true, user });
  } catch (err) {
    next(err);
  }
};

// PUT /api/users/:id — self or admin
const updateUser = async (req, res, next) => {
  try {
    const targetId = parseInt(req.params.id);
    const { role: requestingRole, id: requestingId } = req.user;

    // Only allow self-update or admin
    if (requestingId !== targetId && requestingRole !== 'admin') {
      return res.status(403).json({ success: false, message: 'Access denied' });
    }

    const updated = await userModel.updateUser(targetId, req.body);
    if (!updated) {
      return res.status(404).json({ success: false, message: 'User not found or no valid fields provided' });
    }

    res.json({ success: true, user: updated });
  } catch (err) {
    next(err);
  }
};

module.exports = { getAllUsers, getUserById, updateUser };
