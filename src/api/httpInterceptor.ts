import axios from 'axios';
import type { AxiosInstance, AxiosResponse } from 'axios';

import { store } from '../store';

const excludeUrls: string[] = [];

const shouldExcludeUrl = (url: string): boolean => {
  return excludeUrls.some((pattern) => url.includes(pattern));
};

const createAxiosInstance = (baseURL: string) => {
  const api: AxiosInstance = axios.create({
    baseURL,
    timeout: 15000,
  });

  api.interceptors.request.use(
    (config: any) => {
      if (config.url && shouldExcludeUrl(config.url)) {
        return config;
      }

      const { token } = store.getState().authUser;

      if (!token) {
        config.headers = {
          ...config.headers,
          'Access-Control-Allow-Origin': '*',
          'Content-Type': 'application/json',
        };
        return config;
      }

      config.headers = {
        ...config.headers,
        'Access-Control-Allow-Origin': '*',
        'Content-Type': 'application/json',
        Authorization: `Bearer ${token}`,
      };

      return config;
    },

    (error) => Promise.reject(error)
  );

  api.interceptors.response.use(
    (response: AxiosResponse) => response,

    (error) => {
      const status = error?.response?.status;

      const currentPath = window.location.pathname;

      const isOnLoginPage = currentPath === "/login";

      if (status === 401 && !isOnLoginPage) {
        try {
          store.dispatch({ type: "authUser/clearSession" });
        } catch (_) { }
        window.location.href = "/login";
      }

      return Promise.reject(error);
    }
  );


  return api;
};

export default createAxiosInstance;
