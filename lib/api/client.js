'use client';

import { clearAuth, getToken } from '../auth';

const API_URL = (process.env.NEXT_PUBLIC_API_URL || 'http://localhost:8000').replace(/\/+$/, '');
const API_BASE = `${API_URL}/api/v1`;

export class ApiError extends Error {
  constructor(message, { status = 0, code = null, errors = null } = {}) {
    super(message);
    this.name = 'ApiError';
    this.status = status;
    this.code = code;
    this.errors = errors;
  }
}

export function query(params = {}) {
  const search = new URLSearchParams();
  Object.entries(params).forEach(([key, value]) => {
    if (value !== undefined && value !== null && value !== '') search.append(key, value);
  });
  const text = search.toString();
  return text ? `?${text}` : '';
}

export async function send(path, { method = 'GET', body } = {}) {
  const headers = { Accept: 'application/json' };
  const token = getToken();
  if (token) headers.Authorization = `Bearer ${token}`;
  const isForm = typeof FormData !== 'undefined' && body instanceof FormData;
  if (body !== undefined && !isForm) headers['Content-Type'] = 'application/json';
  let response;
  try {
    response = await fetch(`${API_BASE}${path}`, {
      method, headers, body: body === undefined ? undefined : isForm ? body : JSON.stringify(body),
    });
  } catch {
    throw new ApiError('Cannot reach the server. Please check your internet connection.');
  }
  if (response.status === 401 && !path.startsWith('/auth/') && typeof window !== 'undefined') {
    clearAuth();
    window.location.href = '/login/';
  }
  return response;
}

export async function request(path, options) {
  const response = await send(path, options);
  const json = await response.json().catch(() => null);
  if (!response.ok || json?.success === false) {
    throw new ApiError(json?.message || `Request failed (${response.status})`, {
      status: response.status, code: json?.code ?? null, errors: json?.errors ?? null,
    });
  }
  return json ?? {};
}

export const data = async (path, options) => (await request(path, options)).data;
export const list = async (path, mapRow = (row) => row) => {
  const json = await request(path);
  return { data: (json.data || []).map(mapRow), pagination: json.meta?.pagination || null };
};

export async function download(path, filename) {
  const response = await send(path);
  if (!response.ok) {
    const json = await response.json().catch(() => null);
    throw new ApiError(json?.message || `Download failed (${response.status})`, { status: response.status });
  }
  const blob = await response.blob();
  const url = URL.createObjectURL(blob);
  const link = document.createElement('a');
  link.href = url;
  link.download = filename;
  document.body.appendChild(link);
  link.click();
  link.remove();
  URL.revokeObjectURL(url);
}
