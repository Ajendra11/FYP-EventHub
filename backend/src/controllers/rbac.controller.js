const { query } = require('../config/db');
const {
  ALLOWED_ROLES,
  ROLE_PERMISSIONS,
  getRolePermissions,
} = require('../config/roles');

function getRbacMatrix(req, res) {
  return res.status(200).json({
    status: 'ok',
    currentUser: {
      id: req.user.id,
      email: req.user.email,
      role: req.user.role,
      permissions: getRolePermissions(req.user.role),
    },
    roles: ROLE_PERMISSIONS,
  });
}

async function listUsers(req, res, next) {
  try {
    const result = await query(
      `SELECT id, full_name, email, role, created_at
       FROM users
       ORDER BY created_at DESC`
    );

    return res.status(200).json({
      status: 'ok',
      users: result.rows.map((row) => ({
        id: row.id,
        fullName: row.full_name,
        email: row.email,
        role: row.role,
        createdAt: row.created_at,
      })),
    });
  } catch (err) {
    return next(err);
  }
}

async function updateUserRole(req, res, next) {
  try {
    const { id } = req.params;
    const role = String(req.body?.role || '').trim().toUpperCase();

    if (!ALLOWED_ROLES.includes(role)) {
      return res.status(400).json({
        status: 'error',
        message: `Role must be one of: ${ALLOWED_ROLES.join(', ')}`,
      });
    }

    const result = await query(
      `UPDATE users
       SET role = $1, updated_at = NOW()
       WHERE id = $2
       RETURNING id, full_name, email, role, updated_at`,
      [role, id]
    );

    if (result.rows.length === 0) {
      return res.status(404).json({
        status: 'error',
        message: 'User not found.',
      });
    }

    const updated = result.rows[0];
    return res.status(200).json({
      status: 'ok',
      user: {
        id: updated.id,
        fullName: updated.full_name,
        email: updated.email,
        role: updated.role,
        permissions: getRolePermissions(updated.role),
        updatedAt: updated.updated_at,
      },
    });
  } catch (err) {
    return next(err);
  }
}

function checkAccess(scope) {
  return (req, res) => {
    return res.status(200).json({
      status: 'ok',
      scope,
      grantedTo: {
        id: req.user.id,
        role: req.user.role,
      },
    });
  };
}

module.exports = {
  getRbacMatrix,
  listUsers,
  updateUserRole,
  checkAccess,
};
