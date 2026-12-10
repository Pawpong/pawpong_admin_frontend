import axios, { type InternalAxiosRequestConfig } from 'axios';

type SessionRequest = InternalAxiosRequestConfig & { sessionToken?: string | null };
const baseURL = import.meta.env.DEV ? '/api' : import.meta.env.VITE_API_BASE_URL || 'https://api.pawpong.kr/api';
const solapiClient = axios.create({ baseURL, timeout: 10000, headers: { 'Content-Type': 'application/json' } });

solapiClient.interceptors.request.use((request: SessionRequest) => {
  const token = localStorage.getItem('accessToken');
  request.sessionToken = localStorage.getItem('refreshToken');
  if (token) request.headers.Authorization = `Bearer ${token}`;
  return request;
}, undefined, { synchronous: true });

solapiClient.interceptors.response.use((response) => {
  const request = response.config as SessionRequest;
  if (request.sessionToken !== localStorage.getItem('refreshToken')) throw new Error('로그인 세션이 변경되었습니다.');
  return response;
});

export default solapiClient;
