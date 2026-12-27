const jwt = require('jsonwebtoken');
const env = require('../config/env');
const { hasPermission } = require('../config/roles');

function requireAuth(req, res, next) {
  const token = req.cookies?.[env.authCookieName];

  if (!token) {
    return res.status(401).json({
      status: 'error',
      message: 'Authentication required',
    });
  }

  try {
    const payload = jwt.verify(token, env.jwtSecret);
    req.user = {
      id: payload.sub,
      email: payload.email,
      role: payload.role,
      fullName: payload.fullName,
    };
    return next();
  } catch {
    return res.status(401).json({
      status: 'error',
      message: 'Invalid or expired authentication token',
    });
  }
}

function requireRole(...allowedRoles) {
  return (req, res, next) => {
    if (!req.user) {
      return res.status(401).json({
        status: 'error',
        message: 'Authentication required',
      });
    }

    if (!allowedRoles.includes(req.user.role)) {
      return res.status(403).json({
        status: 'error',
        message: 'Forbidden: your role does not have access to this resource',
        requiredRoles: allowedRoles,
        currentRole: req.user.role,
      });
    }

    return next();
  };
}

function requirePermission(...requiredPermissions) {
  return (req, res, next) => {
    if (!req.user) {
      return res.status(401).json({
        status: 'error',
        message: 'Authentication required',
      });
    }

    const missing = requiredPermissions.filter(
      (perm) => !hasPermission(req.user.role, perm)
    );

    if (missing.length > 0) {
      return res.status(403).json({
        status: 'error',
        message: 'Forbidden: missing required permissions',
        missingPermissions: missing,
        currentRole: req.user.role,
      });
    }

    return next();
  };
}

module.exports = {
  requireAuth,
  requireRole,
  requirePermission,
};
