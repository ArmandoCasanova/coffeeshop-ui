import axios, {
  AxiosError,
  AxiosResponse,
  AxiosInstance,
  InternalAxiosRequestConfig,
} from "axios";
import AsyncStorage from "@react-native-async-storage/async-storage";

const onRequest = async (config: InternalAxiosRequestConfig) => {
  try {
    const token = await AsyncStorage.getItem("accessToken");
    if (token && config.headers) {
      config.headers.Authorization = `Bearer ${token}`;
    }
  } catch (error) {
    console.error("Error getting access token:", error);
  }
  return config;
};

const onRequestError = (error: AxiosError): Promise<AxiosError> =>
  Promise.reject(error);

const onResponse = (response: AxiosResponse): AxiosResponse => response;

const onResponseError = async (error: AxiosError): Promise<AxiosError> => {
  const status = error.response?.status;
  
  if (status === 401 || status === 403) {
    // Token expirado o inválido - limpiar almacenamiento y redirigir
    try {
      await AsyncStorage.multiRemove([
        'userId',
        'userName', 
        'userEmail',
        'userLastName',
        'userRole',
        'userIsVerified',
        'accessToken',
        'refreshToken'
      ]);
    } catch (clearError) {
      console.error('Error clearing storage on auth error:', clearError);
    }
  }
  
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
