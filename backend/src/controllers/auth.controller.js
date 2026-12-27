const bcrypt = require('bcryptjs');
const jwt = require('jsonwebtoken');
const { query } = require('../config/db');
const env = require('../config/env');
const { ALLOWED_ROLES, getRolePermissions } = require('../config/roles');

const BCRYPT_ROUNDS = 12;

function parseExpiresInMs(expiresIn) {
  const match = /^(\d+)([smhd])$/.exec(String(expiresIn).trim());
  if (!match) return 15 * 60 * 1000;
  const value = Number(match[1]);
  const unit = match[2];
  const multipliers = {
    s: 1000,
    m: 60 * 1000,
    h: 60 * 60 * 1000,
    d: 24 * 60 * 60 * 1000,
  };
  return value * multipliers[unit];
}

function setAuthCookie(res, user) {
  const token = jwt.sign(
    {
      sub: user.id,
      email: user.email,
      role: user.role,
      fullName: user.full_name,
    },
    env.jwtSecret,
    { expiresIn: env.jwtExpiresIn }
  );

  res.cookie(env.authCookieName, token, {
    httpOnly: true,
    sameSite: 'lax',
    secure: env.nodeEnv === 'production',
    maxAge: parseExpiresInMs(env.jwtExpiresIn),
    path: '/',
  });
}

function sanitizeUser(row) {
  return {
    id: row.id,
    fullName: row.full_name,
    organizationName: row.organization_name || '',
    email: row.email,
    role: row.role,
    permissions: getRolePermissions(row.role),
    createdAt: row.created_at,
  };
}

async function register(req, res, next) {
  try {
    const fullName = String(req.body?.fullName || '').trim();
    const organizationName = String(req.body?.organizationName || '').trim();
    const email = String(req.body?.email || '').trim().toLowerCase();
    const password = String(req.body?.password || '');
    const role = req.body?.role ? String(req.body.role).trim().toUpperCase() : 'ORGANIZER_ADMIN';

    if (!fullName || fullName.length < 2) {
      return res.status(400).json({
        status: 'error',
        message: 'Full name must be at least 2 characters.',
      });
    }

    if (!email || !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)) {
      return res.status(400).json({
        status: 'error',
        message: 'A valid email address is required.',
      });
    }

    if (password.length < 8) {
      return res.status(400).json({
        status: 'error',
        message: 'Password must be at least 8 characters long.',
      });
    }

    if (!ALLOWED_ROLES.includes(role)) {
      return res.status(400).json({
        status: 'error',
        message: `Role must be one of: ${ALLOWED_ROLES.join(', ')}`,
      });
    }

    const existing = await query(
      'SELECT id FROM users WHERE LOWER(email) = LOWER($1)',
      [email]
    );

    if (existing.rows.length > 0) {
      return res.status(409).json({
        status: 'error',
        message: 'An account with this email already exists.',
      });
    }

    const passwordHash = await bcrypt.hash(password, BCRYPT_ROUNDS);

    const inserted = await query(
      `INSERT INTO users (full_name, organization_name, email, password_hash, role)
       VALUES ($1, $2, $3, $4, $5)
       RETURNING id, full_name, organization_name, email, role, created_at`,
      [fullName, organizationName, email, passwordHash, role]
    );

    const user = inserted.rows[0];
    setAuthCookie(res, user);

    return res.status(201).json({
      status: 'ok',
      user: sanitizeUser(user),
    });
  } catch (err) {
    return next(err);
  }
}

async function login(req, res, next) {
  try {
    const email = String(req.body?.email || '').trim().toLowerCase();
    const password = String(req.body?.password || '');

    if (!email || !password) {
      return res.status(400).json({
        status: 'error',
        message: 'Email and password are required.',
      });
    }

    const result = await query(
      `SELECT id, full_name, organization_name, email, password_hash, role, created_at
       FROM users
       WHERE LOWER(email) = LOWER($1)`,
      [email]
    );

    if (result.rows.length === 0) {
      return res.status(401).json({
        status: 'error',
        message: 'Invalid email or password.',
      });
    }

    const user = result.rows[0];
    const valid = await bcrypt.compare(password, user.password_hash);

    if (!valid) {
      return res.status(401).json({
        status: 'error',
        message: 'Invalid email or password.',
      });
    }

    setAuthCookie(res, user);

    return res.status(200).json({
      status: 'ok',
      user: sanitizeUser(user),
    });
  } catch (err) {
    return next(err);
  }
}

function logout(req, res) {
  res.clearCookie(env.authCookieName, {
    httpOnly: true,
    sameSite: 'lax',
    secure: env.nodeEnv === 'production',
    path: '/',
  });

  return res.status(200).json({
    status: 'ok',
    message: 'Logged out successfully.',
  });
}

async function me(req, res, next) {
  try {
    const result = await query(
      `SELECT id, full_name, organization_name, email, role, created_at
       FROM users
       WHERE id = $1`,
      [req.user.id]
    );

    if (result.rows.length === 0) {
      return res.status(401).json({
        status: 'error',
        message: 'User account no longer exists.',
      });
    }

    return res.status(200).json({
      status: 'ok',
      user: sanitizeUser(result.rows[0]),
    });
  } catch (err) {
    return next(err);
  }
}

module.exports = {
  register,
  login,
  logout,
  me,
};
