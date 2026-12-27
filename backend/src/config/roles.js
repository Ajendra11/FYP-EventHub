const ROLES = Object.freeze({
  ORGANIZER_ADMIN: 'ORGANIZER_ADMIN',
  EVENT_COORDINATOR: 'EVENT_COORDINATOR',
  FINANCE: 'FINANCE',
});

const ALLOWED_ROLES = Object.values(ROLES);

const PERMISSIONS = Object.freeze({
  EVENTS_MANAGE: 'events:manage',
  USERS_MANAGE: 'users:manage',
  BUDGET_READ: 'budget:read',
  BUDGET_WRITE: 'budget:write',
  REPORTS_READ: 'reports:read',
  GUESTS_MANAGE: 'guests:manage',
  FLOORPLAN_MANAGE: 'floorplan:manage',
  FLOORPLAN_READ: 'floorplan:read',
  VENDORS_MANAGE: 'vendors:manage',
  CHECKIN_SCAN: 'checkin:scan',
});

const ROLE_PERMISSIONS = Object.freeze({
  [ROLES.ORGANIZER_ADMIN]: [
    PERMISSIONS.EVENTS_MANAGE,
    PERMISSIONS.USERS_MANAGE,
    PERMISSIONS.BUDGET_READ,
    PERMISSIONS.BUDGET_WRITE,
    PERMISSIONS.REPORTS_READ,
    PERMISSIONS.GUESTS_MANAGE,
    PERMISSIONS.FLOORPLAN_MANAGE,
    PERMISSIONS.FLOORPLAN_READ,
    PERMISSIONS.VENDORS_MANAGE,
    PERMISSIONS.CHECKIN_SCAN,
  ],
  [ROLES.EVENT_COORDINATOR]: [
    PERMISSIONS.GUESTS_MANAGE,
    PERMISSIONS.FLOORPLAN_READ,
    PERMISSIONS.VENDORS_MANAGE,
    PERMISSIONS.CHECKIN_SCAN,
  ],
  [ROLES.FINANCE]: [
    PERMISSIONS.BUDGET_READ,
    PERMISSIONS.BUDGET_WRITE,
    PERMISSIONS.REPORTS_READ,
  ],
});

function getRolePermissions(role) {
  return ROLE_PERMISSIONS[role] || [];
}

function hasPermission(role, permission) {
  return getRolePermissions(role).includes(permission);
}

module.exports = {
  ROLES,
  ALLOWED_ROLES,
  PERMISSIONS,
  ROLE_PERMISSIONS,
  getRolePermissions,
  hasPermission,
};
