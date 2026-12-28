'use client';

// Browser-only session storage for the school admin account.
const TOKEN_KEY = 'edupulse_token';
const USER_KEY = 'edupulse_user';

const inBrowser = () => typeof window !== 'undefined';

export function getToken() {
  return inBrowser() ? localStorage.getItem(TOKEN_KEY) : null;
}

export function getUser() {
  if (!inBrowser()) return null;
  try {
    return JSON.parse(localStorage.getItem(USER_KEY) || 'null');
  } catch {
    return null;
  }
}

export function setAuth(token, user) {
  localStorage.setItem(TOKEN_KEY, token);
  localStorage.setItem(USER_KEY, JSON.stringify(user || {}));
}

export function clearAuth() {
  if (!inBrowser()) return;
  localStorage.removeItem(TOKEN_KEY);
  localStorage.removeItem(USER_KEY);
}

export function isAuthenticated() {
  return Boolean(getToken());
}

export function isSchoolAdmin() {
  return isAuthenticated() && getUser()?.role === 'admin';
}
