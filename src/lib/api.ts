export const API_BASE_URL = (
  import.meta.env.VITE_API_BASE_URL || `${window.location.origin}/anansiai/api`
).replace(/\/+$/,'');

export function apiUrl(path: string): string {
  if (/^https?:\/\//i.test(path)) return path;
  const clean = path.replace(/^\/+/, '');
  return `${API_BASE_URL}/${clean}`;
}

export async function apiFetch(path: string, options: RequestInit = {}) {
  const url = apiUrl(path);
  const headers = {
    Accept: 'application/json',
    ...(options.headers || {}),
  } as Record<string,string>;
  const storedToken = localStorage.getItem('auth_token');
  if (storedToken && !headers['Authorization']) {
    headers['Authorization'] = `Bearer ${storedToken}`;
  }
  return fetch(url, { ...options, headers });
}

export async function apiFetchWithTimeout(path: string, options: RequestInit = {}, timeoutMs = 8000) {
  const controller = new AbortController();
  const id = setTimeout(() => controller.abort(), timeoutMs);
  try {
    return await apiFetch(path, { ...options, signal: controller.signal });
  } finally {
    clearTimeout(id);
  }
}
