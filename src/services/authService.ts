import type { AuthUser } from '../types';

/**
 * PHASE 1 DEMO AUTHENTICATION SERVICE
 * -----------------------------------
 * Do NOT use frontend-only checks as production security.
 * Real authentication, JWT/session cookies, and role verification
 * will be implemented server-side in Phase 2.
 */

export const DEMO_CUSTOMER_ACCOUNT: AuthUser = {
  id: 'cust-demo',
  name: 'Aarav Sharma (Demo)',
  email: 'customer@haptechdigital.in',
  phone: '+91 98765 43210',
  role: 'customer',
  avatarInitials: 'AS',
  isDemoAccount: true,
};

export const DEMO_ADMIN_ACCOUNT: AuthUser = {
  id: 'admin-demo',
  name: 'HAPTECH Store Admin (Demo)',
  email: 'admin@haptechdigital.in',
  phone: '+91 98400 00000',
  role: 'admin',
  avatarInitials: 'HD',
  isDemoAccount: true,
};

export const authService = {
  loginCustomerDemo(email: string): AuthUser {
    return {
      ...DEMO_CUSTOMER_ACCOUNT,
      email: email.trim() || DEMO_CUSTOMER_ACCOUNT.email,
    };
  },

  registerCustomerDemo(name: string, email: string, phone: string): AuthUser {
    const initials = name
      .split(' ')
      .filter(Boolean)
      .slice(0, 2)
      .map((part) => part[0]?.toUpperCase() ?? '')
      .join('') || 'HD';

    return {
      id: `cust-${Date.now()}`,
      name: name.trim(),
      email: email.trim(),
      phone: phone.trim(),
      role: 'customer',
      avatarInitials: initials,
      isDemoAccount: true,
    };
  },

  loginAdminDemo(email: string): AuthUser {
    return {
      ...DEMO_ADMIN_ACCOUNT,
      email: email.trim() || DEMO_ADMIN_ACCOUNT.email,
    };
  },
};
