import axios, { type AxiosInstance, type InternalAxiosRequestConfig } from 'axios'
import { getStoredToken } from '../auth/authStorage'

const BASE_URL = import.meta.env.VITE_BASE_URL ?? ''

/** In-memory cache for ETag and Last-Modified per URL (key = method+url) */
const cacheHeaders = new Map<string, { etag?: string; lastModified?: string }>()

function requestInterceptor(config: InternalAxiosRequestConfig) {
  const key = `${config.method ?? 'GET'}_${config.url ?? ''}`
  const cached = cacheHeaders.get(key)
  if (cached && (config.method === 'get' || config.method === 'GET')) {
    if (cached.etag) config.headers.set('If-None-Match', cached.etag)
    if (cached.lastModified) config.headers.set('If-Modified-Since', cached.lastModified)
  }
  return config
}

function responseInterceptor(response: any) {
  const req = response.config as InternalAxiosRequestConfig
  const key = `${req.method ?? 'GET'}_${req.url ?? ''}`
  const etag = response.headers?.['etag']
  const lastModified = response.headers?.['last-modified']
  if (etag || lastModified) {
    cacheHeaders.set(key, {
      ...cacheHeaders.get(key),
      ...(etag && { etag }),
      ...(lastModified && { lastModified }),
    })
  }
  return response
}

export function createApiClient(getToken: () => string | null = getStoredToken): AxiosInstance {
  const client = axios.create({
    baseURL: BASE_URL,
    headers: { 'Content-Type': 'application/json' },
  })

  client.interceptors.request.use((config) => {
    const token = getToken()
    if (token) config.headers.set('Authorization', `Bearer ${token}`)
    return requestInterceptor(config)
  })

  client.interceptors.response.use(responseInterceptor, (err) => Promise.reject(err))

  return client
}

let defaultClient: AxiosInstance | null = null

export function getApiClient(): AxiosInstance {
  if (!defaultClient) defaultClient = createApiClient(getStoredToken)
  return defaultClient
}
