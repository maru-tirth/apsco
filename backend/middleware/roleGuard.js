/**
 * Middleware factory: restricts route access to specified roles.
 * Must be used AFTER auth middleware (requires req.user).
 *
 * Usage: roleGuard('executive', 'admin')
 */
const roleGuard = (...allowedRoles) => {
  return (req, res, next) => {
    if (!req.user || !allowedRoles.includes(req.user.role)) {
      return res.status(403).json({
        success: false,
        message: 'Access denied: insufficient permissions',
      });
    }
    next();
  };
};

module.exports = roleGuard;
