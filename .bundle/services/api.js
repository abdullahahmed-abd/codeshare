import axios from 'axios';
import CookieManager from '@react-native-cookies/cookies';

const api = axios.create({
  baseURL: 'https://<backend-domain>/api/sunduk-service',
  withCredentials: true,
});

// Har request ke sath JSESSIONID attach karo
api.interceptors.request.use(async (config) => {
  const cookies = await CookieManager.get('https://<backend-domain>');
  if (cookies.JSESSIONID) {
    config.headers.Cookie = `JSESSIONID=${cookies.JSESSIONID.value}`;
  }
  return config;
});

export default api;
