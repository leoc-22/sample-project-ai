import axios, { AxiosError } from 'axios';
import { v4 as uuidv4 } from 'uuid';
import { env } from 'src/config/env';
import { logger } from 'src/logger';

export const http = axios.create({
  baseURL: env.EXTERNAL_API_URL,
  timeout: env.HTTP_TIMEOUT_MS
});

http.interceptors.request.use((config) => {
  const id = uuidv4();
  config.headers = config.headers || {};
  config.headers['X-Request-Id'] = id;
  return config;
});

http.interceptors.response.use(
  (resp) => resp,
  (err: AxiosError) => {
    const status = err.response?.status;
    const url = err.config?.url;
    logger.warn('HTTP error', { status, url });
    return Promise.reject(err);
  }
);

export async function getJson<T>(path: string): Promise<T> {
  const res = await http.get<T>(path, { headers: { Accept: 'application/json' } });
  return res.data;
}
