async function request(path, { method = 'GET', token, body } = {}) {
  const headers = {};
  if (body) headers['Content-Type'] = 'application/json';
  if (token) headers.Authorization = `Bearer ${token}`;

  const res = await fetch(path, {
    method,
    headers,
    body: body ? JSON.stringify(body) : undefined,
  });

  if (!res.ok) {
    const data = await res.json().catch(() => ({}));
    const error = new Error(data.error || `Request failed (${res.status})`);
    error.status = res.status;
    throw error;
  }

  return res.json();
}

export const login = (credentials) =>
  request('/api/login', { method: 'POST', body: credentials });

export const getStatus = (token) => request('/api/status', { token });

export const getMessages = (token) => request('/api/messages', { token });

export const sendMessage = (token, text) =>
  request('/api/messages', { method: 'POST', token, body: { text } });