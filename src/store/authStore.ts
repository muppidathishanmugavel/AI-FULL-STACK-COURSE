import { create } from 'zustand';
import { authService } from '../services/authService';
import type { AuthUser, LanguageCode } from '../types';

const CUSTOMER_KEY = 'haptech_customer_session_v1';
const ADMIN_KEY = 'haptech_admin_session_v1';
const LANG_KEY = 'haptech_lang_v1';

function loadSession(key: string): AuthUser | null {
  try {
    const raw = localStorage.getItem(key);
    return raw ? (JSON.parse(raw) as AuthUser) : null;
  } catch {
    return null;
  }
}

interface AuthState {
  customerUser: AuthUser | null;
  adminUser: AuthUser | null;
  language: LanguageCode;
  loginCustomerDemo: (email: string) => AuthUser;
  registerCustomerDemo: (name: string, email: string, phone: string) => AuthUser;
  logoutCustomer: () => void;
  loginAdminDemo: (email: string) => AuthUser;
  logoutAdmin: () => void;
  setLanguage: (lang: LanguageCode) => void;
}

export const useAuthStore = create<AuthState>((set) => ({
  customerUser: loadSession(CUSTOMER_KEY),
  adminUser: loadSession(ADMIN_KEY),
  language: (localStorage.getItem(LANG_KEY) as LanguageCode) || 'en',

  loginCustomerDemo: (email) => {
    const user = authService.loginCustomerDemo(email);
    localStorage.setItem(CUSTOMER_KEY, JSON.stringify(user));
    set({ customerUser: user });
    return user;
  },

  registerCustomerDemo: (name, email, phone) => {
    const user = authService.registerCustomerDemo(name, email, phone);
    localStorage.setItem(CUSTOMER_KEY, JSON.stringify(user));
    set({ customerUser: user });
    return user;
  },

  logoutCustomer: () => {
    localStorage.removeItem(CUSTOMER_KEY);
    set({ customerUser: null });
  },

  loginAdminDemo: (email) => {
    const user = authService.loginAdminDemo(email);
    localStorage.setItem(ADMIN_KEY, JSON.stringify(user));
    set({ adminUser: user });
    return user;
  },

  logoutAdmin: () => {
    localStorage.removeItem(ADMIN_KEY);
    set({ adminUser: null });
  },

  setLanguage: (lang) => {
    localStorage.setItem(LANG_KEY, lang);
    set({ language: lang });
  },
}));
