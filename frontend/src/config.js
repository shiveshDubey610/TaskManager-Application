const API_BASE_URL = import.meta.env.VITE_API_URL || 'http://localhost:5001';

export const TASKS_URL = `${API_BASE_URL}/tasks`;
export const AUTH_URL = `${API_BASE_URL}/auth`;
