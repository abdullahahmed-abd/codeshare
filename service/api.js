import axios from 'axios';
import CookieManager from '@react-native-cookies/cookies';

const api = axios.create({
  baseURL: 'https://ad2c1292da23.ngrok-free.app/api/sunduk-service',
  withCredentials: true,
});

// Har request ke sath JSESSIONID bhejo
api.interceptors.request.use(async (config) => {
  const cookies = await CookieManager.get('https://ad2c1292da23.ngrok-free.app');
  if (cookies.JSESSIONID) {
    config.headers.Cookie = `JSESSIONID=${cookies.JSESSIONID.value}`;
  }
  return config;
});

export default api;
