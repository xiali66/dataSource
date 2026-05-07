import axios from 'axios'

const instance = axios.create({ timeout: 15000 })

type RequestConfig = { url: string; params?: Record<string, unknown>; data?: unknown }

export const http = {
  get<T = unknown>({ url, params }: RequestConfig) {
    return instance.get<T>(url, { params }).then((res) => res.data)
  },
  post<T = unknown>({ url, data }: RequestConfig) {
    return instance.post<T>(url, data).then((res) => res.data)
  },
  put<T = unknown>({ url, data }: RequestConfig) {
    return instance.put<T>(url, data).then((res) => res.data)
  },
  delete<T = unknown>({ url, data, params }: RequestConfig) {
    return instance.delete<T>(url, { data, params }).then((res) => res.data)
  }
}
