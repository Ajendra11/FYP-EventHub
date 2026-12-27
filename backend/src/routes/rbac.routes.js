const express = require('express');
const {
  getRbacMatrix,
  checkAccess,
} = require('../controllers/rbac.controller');
const {
  requireAuth,
  requirePermission,
} = require('../middleware/auth.middleware');
const { PERMISSIONS } = require('../config/roles');

const router = express.Router();

router.get('/matrix', requireAuth, getRbacMatrix);
router.get(
  '/check/admin',
  requireAuth,
  requirePermission(PERMISSIONS.USERS_MANAGE),
  checkAccess('admin')
);
router.get(
  '/check/finance',
  requireAuth,
  requirePermission(PERMISSIONS.BUDGET_WRITE),
  checkAccess('finance')
);
router.get(
  '/check/coordinator',
  requireAuth,
  requirePermission(PERMISSIONS.CHECKIN_SCAN),
  checkAccess('coordinator')
);

module.exports = router;
