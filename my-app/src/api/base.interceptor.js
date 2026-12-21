import { useEffect } from 'react';

import { getStorageItem } from "../utils/asyncStorage.utils.js";
import BaseInstance from "./base-instance.js";

export const BaseInterceptors = ({ children }) => {
  useEffect(() => {
    const RequestInterceptor =
      BaseInstance.interceptors.request.use(
        async (config) => {
          const token = await getStorageItem('token');

          if (token) {
            config.headers.Authorization = token;
          }

          return config;
        },
        (error) => {
          return Promise.reject(error);
        }
      );

    return () => {
      BaseInstance.interceptors.request.eject(RequestInterceptor);
    };
  }, []);

  return children;
};