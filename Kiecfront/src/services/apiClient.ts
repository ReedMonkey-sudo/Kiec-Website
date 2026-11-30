import axios from 'axios';
import type { AxiosError } from 'axios';
import { API_BASE_URL } from '../config/api';
import { useAuthStore } from '../stores/authStore';

export const apiClient = axios.create({
  baseURL: API_BASE_URL,
});

apiClient.interceptors.request.use((config) => {
  const token = useAuthStore.getState().accessToken;
  if (token) config.headers.Authorization = `Bearer ${token}`;
  if (config.data instanceof FormData) {
    delete config.headers['Content-Type'];
  } else if (config.data !== undefined) {
    config.headers['Content-Type'] = 'application/json';
  }
  return config;
});

apiClient.interceptors.response.use(
  (response) => response,
  async (error: AxiosError<{ error?: string; message?: string }>) => {
    if (error.response?.status === 401 && useAuthStore.getState().accessToken) {
      useAuthStore.getState().clearSession();
      if (window.location.pathname !== '/login') window.location.replace('/login');
    }
    return Promise.reject(error);
  },
);

export function unwrap<T>(response: { data: unknown }): T {
  const body = response.data as { data?: T };
  return (body.data ?? body) as T;
}

export function getApiErrorMessage(error: unknown, fallback = 'Request failed'): string {
  if (typeof error === 'object' && error !== null && 'response' in error) {
    const response = (error as AxiosError<{ error?: string; message?: string }>).response;
    const message = response?.data?.message ?? response?.data?.error;
    if (message) return message;
  }
  if (error instanceof Error && error.message) return error.message;
  return fallback;
}
