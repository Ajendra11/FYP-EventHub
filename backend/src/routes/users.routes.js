const express = require('express');
const { listUsers, updateUserRole } = require('../controllers/rbac.controller');
const { requireAuth, requireRole } = require('../middleware/auth.middleware');
const { ROLES } = require('../config/roles');

const router = express.Router();

router.get('/', requireAuth, requireRole(ROLES.ORGANIZER_ADMIN), listUsers);
router.patch(
  '/:id/role',
  requireAuth,
  requireRole(ROLES.ORGANIZER_ADMIN),
  updateUserRole
);

module.exports = router;
