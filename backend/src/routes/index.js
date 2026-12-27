const express = require('express');
const healthRoutes = require('./health.routes');
const authRoutes = require('./auth.routes');
const rbacRoutes = require('./rbac.routes');
const usersRoutes = require('./users.routes');

const router = express.Router();

router.use('/health', healthRoutes);
router.use('/auth', authRoutes);
router.use('/rbac', rbacRoutes);
router.use('/users', usersRoutes);

module.exports = router;
