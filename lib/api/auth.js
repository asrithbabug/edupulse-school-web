import { data, request } from './client';

export const authApi = {
  login: ({ id, password }) => data('/auth/login', { method: 'POST', body: { id: String(id).trim().toUpperCase(), password, role: 'admin', device_name: 'school-web' } }),
  logout: () => request('/auth/logout', { method: 'POST' }).catch(() => null),
  forgotPassword: (identifier) => request('/auth/password/forgot', { method: 'POST', body: { identifier: String(identifier).trim() } }),
  verifyPasswordToken: (token) => data(`/auth/password/verify/${encodeURIComponent(token)}`),
  setPassword: ({ token, password }) => request('/auth/password/set', { method: 'POST', body: { token, password } }),
  resendSetupLink: (userId) => data(`/users/${encodeURIComponent(userId)}/setup-link`, { method: 'POST' }),
};
