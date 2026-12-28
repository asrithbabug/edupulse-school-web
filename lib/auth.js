// Compatibility entry point. Existing pages import from '@/lib/auth'.
// Keep this file so the refactor cannot change session behavior or wiring.
export {
  getToken,
  getUser,
  setAuth,
  clearAuth,
  isAuthenticated,
  isSchoolAdmin,
} from './auth/session';
