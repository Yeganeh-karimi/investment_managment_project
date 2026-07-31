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

const dedupCache = new Map<string, Promise<unknown>>();
const MAX_DEDUP_ENTRIES = 100;

function lastResortEvict(): void {
  if (dedupCache.size < MAX_DEDUP_ENTRIES) return;
  const key = dedupCache.keys().next().value;
  if (key !== undefined) {
    dedupCache.delete(key);
  }
}

function readAuthToken(): string | undefined {
  if (typeof window !== "undefined") {
    const raw = localStorage.getItem(TOKEN_KEY);
    if (raw) {
      return raw.startsWith("Bearer ") ? raw : `Bearer ${raw}`;
    }
  }
  return undefined;
}

const SAFE_READ_METHODS = new Set(["GET", "HEAD"]);

export async function customMutator<T>(
  url: string,
  options?: {
    method?: string;
    headers?: Record<string, string>;
    body?: unknown;
    signal?: AbortSignal;
  },
): Promise<T> {
  const method = (options?.method ?? "GET").toUpperCase();

  if (!SAFE_READ_METHODS.has(method)) {
    const config: AxiosRequestConfig = {
      url,
      method: method as AxiosRequestConfig["method"],
      headers: options?.headers,
      data: options?.body,
      signal: options?.signal,
    };
    return axiosInstance.request<T>(config).then((r) => r.data);
  }

  const authHeader = options?.headers?.Authorization ?? readAuthToken() ?? "";
  const cacheKey = `${method}:${url}:${authHeader}`;

  const existing = dedupCache.get(cacheKey);
  if (existing) {
    return existing as Promise<T>;
  }

  lastResortEvict();

  const config: AxiosRequestConfig = {
    url,
    method: method as AxiosRequestConfig["method"],
    headers: options?.headers,
    data: options?.body,
    signal: options?.signal,
  };

  const promise = axiosInstance.request<T>(config).then((r) => r.data);

  dedupCache.set(cacheKey, promise);

  promise.then(
    () => setTimeout(() => dedupCache.delete(cacheKey), 1_000),
    () => dedupCache.delete(cacheKey),
  );

  return promise;
}

export default axiosInstance;
