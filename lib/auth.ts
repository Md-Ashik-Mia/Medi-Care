const API_URL = 'http://localhost:4000'; // process.env.NEXT_PUBLIC_API_URL || 'http://localhost:4000';

export const setToken = (token: string) => {
  if (typeof window !== 'undefined') {
    localStorage.setItem('token', token);
  }
};

export const getToken = () => {
  if (typeof window !== 'undefined') {
    return localStorage.getItem('token');
  }
  return null;
};

export const removeToken = () => {
  if (typeof window !== 'undefined') {
    localStorage.removeItem('token');
  }
};

export const fetcher = async (url: string, options: RequestInit = {}) => {
  const token = getToken();
  const headers = {
    'Content-Type': 'application/json',
    ...(token ? { Authorization: `Bearer ${token}` } : {}),
    ...options.headers,
  };

  console.log('Fetcher called:', { url, method: options.method || 'GET' });

  const response = await fetch(`${API_URL}${url}`, {
    ...options,
    headers,
  });

  console.log('Response received:', { status: response.status, ok: response.ok });

  if (!response.ok) {
    const error = await response.json();
    console.error('API error:', error);
    throw new Error(error.message || 'Something went wrong');
  }

  return response.json();
};
