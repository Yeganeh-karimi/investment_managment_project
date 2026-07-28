import axios, {
  AxiosError,
  AxiosRequestConfig,
  AxiosResponse,
} from "axios";

const TOKEN_KEY = "auth_token";

const axiosInstance = axios.create({
  baseURL:
    process.env.NEXT_PUBLIC_API_BASE_URL ||
    process.env.NEXT_PUBLIC_API_URL ||
    "",
  headers: {
    "Content-Type": "application/json",
  },
  timeout: 30_000,
});

axiosInstance.interceptors.request.use(
  (config) => {
    if (typeof window !== "undefined") {
      const token = localStorage.getItem(TOKEN_KEY);
      if (token) {
        config.headers.Authorization = `Bearer ${token}`;
      }
    }
    return config;
  },
  (error) => Promise.reject(error),
);

axiosInstance.interceptors.response.use(
  (response: AxiosResponse) => response,
  (error: AxiosError) => {
    if (error.response?.status === 401) {
      if (typeof window !== "undefined") {
        localStorage.removeItem(TOKEN_KEY);
        window.location.href = "/login";
      }
    }
    return Promise.reject(error);
  },
);

export type OrvalMutatorConfig<T = unknown> = {
  url: string;
  method: "GET" | "POST" | "PUT" | "PATCH" | "DELETE";
  headers?: Record<string, string>;
  data?: T;
  params?: Record<string, unknown>;
  signal?: AbortSignal;
};

export async function customMutator<T>(
  config: OrvalMutatorConfig,
): Promise<T> {
  const axiosConfig: AxiosRequestConfig = {
    url: config.url,
    method: config.method,
    headers: config.headers,
    data: config.data,
    params: config.params,
    signal: config.signal,
  };

  const response = await axiosInstance.request<T>(axiosConfig);
  return response.data;
}

export default axiosInstance;
