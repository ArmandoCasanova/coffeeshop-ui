import axios, {
  AxiosError,
  AxiosResponse,
  AxiosInstance,
  InternalAxiosRequestConfig,
} from "axios";
import AsyncStorage from "@react-native-async-storage/async-storage";
import { logApi } from "@/utils/logger";

const onRequest = async (config: InternalAxiosRequestConfig) => {
  try {
    const token = await AsyncStorage.getItem("accessToken");
    
    if (config.headers && token) {
      config.headers.Authorization = `Bearer ${token}`;
    }

    logApi.logApiCall(
      config.url || '',
      config.method?.toUpperCase() || 'GET',
      undefined,
      undefined,
      undefined
    );
  } catch (error) {
    console.error("Error getting access token:", error);
  }
  return config;
};

const onRequestError = (error: AxiosError): Promise<AxiosError> => {
  logApi.logApiCall(
    error.config?.url || 'unknown',
    error.config?.method?.toUpperCase() || 'UNKNOWN',
    error.response?.status,
    undefined,
    error as any
  );
  return Promise.reject(error);
};

const onResponse = (response: AxiosResponse): AxiosResponse => {
  if (response.config) {
    logApi.logApiCall(
      response.config.url || '',
      response.config.method?.toUpperCase() || 'GET',
      response.status,
      undefined,
      undefined
    );
  }
  return response;
};

const onResponseError = (error: AxiosError): Promise<AxiosError> => {
  const status = error.response?.status;
  const endpoint = error.config?.url || 'unknown';
  const method = error.config?.method?.toUpperCase() || 'UNKNOWN';
  
  logApi.logApiCall(endpoint, method, status, undefined, error as any);

  return Promise.reject(error);
};

const setupInterceptorsTo = (axiosInstance: AxiosInstance): AxiosInstance => {
  axiosInstance.interceptors.request.use(onRequest, onRequestError);
  axiosInstance.interceptors.response.use(onResponse, onResponseError);
  return axiosInstance;
};

export const HTTP = setupInterceptorsTo(
  axios.create({
    baseURL: process.env.EXPO_PUBLIC_API_URL,
    headers: {
      Accept: "application/json",
      "Content-Type": "application/json",
    },
    withCredentials: true,
  }),
);

