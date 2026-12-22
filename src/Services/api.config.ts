import axios from 'axios'
import {
  apiRequestStarted,
  apiRequestCompleted,
  apiRequestFailed,
} from '../store/actions/common/common.actions'

export const ACCESS_TOKEN_KEY = 'access_toek_key'

const rawBaseUrl = (import.meta as any).env?.VITE_API_BASE_URL || 'http://localhost:9000'
const API_BASE_URL = rawBaseUrl.endsWith('/') ? rawBaseUrl : `${rawBaseUrl}/`

class ApiConfig {
  static axiosInstance: any = null

  /**
   * Lazily creates the axios client with the backend baseURL so requests can
   * never fall back to the Vite dev origin (localhost:5173) when init() has
   * not run yet or the env var is missing.
   */
  private ensureInstance() {
    if (!ApiConfig.axiosInstance) {
      ApiConfig.axiosInstance = axios.create({ baseURL: API_BASE_URL })
    }
    return ApiConfig.axiosInstance
  }

  init = (appStore: any) => {
    const instance = this.ensureInstance()
    instance.defaults.baseURL = API_BASE_URL
    instance.interceptors.request.use((request: any) => {
      appStore.dispatch(apiRequestStarted({ loading: true }))
      return request
    })

    instance.interceptors.response.use(
      (response: any) => {
        if (response.status === 200 || response.status === 201) {
          appStore.dispatch(apiRequestCompleted({ ...response.data, loading: false }))
          return Promise.resolve(response.data)
        }
        appStore.dispatch(
          apiRequestCompleted({ ...response.data, loading: false, success: false }),
        )
        return Promise.reject(response.statusText)
      },
      (err: any) => {
        appStore.dispatch(
          apiRequestFailed({
            loading: false,
            message: err?.response?.data?.message || 'Something went wrong. Please try again.',
          }),
        )
        return Promise.reject({ success: false })
      },
    )
  }

  getConfig(config: any) {
    let requestHeader: any = { authorization: 'rmtoken' + this.getAuthToken() }
    if (config && 'headers' in config) {
      requestHeader = { ...requestHeader, ...config.headers }
    }
    return { ...config, headers: requestHeader }
  }

  get = (url: string, config?: any) => {
    if (this.getAuthToken()) {
      config = this.getConfig(config)
    }
    return this.ensureInstance().get(url, config)
  }

  all = (urls: Array<string>, config?: any) => {
    if (this.getAuthToken()) {
      config = this.getConfig(config)
    }
    return axios.all(urls.map((url: string) => this.ensureInstance().get(url, config)))
  }

  post = (url: string, data?: any, config?: any) => {
    if (this.getAuthToken()) {
      config = this.getConfig(config)
    }
    return this.ensureInstance().post(url, data, config)
  }

  put = (url: string, data?: any, config?: any) => {
    if (this.getAuthToken()) {
      config = this.getConfig(config)
    }
    return this.ensureInstance().put(url, data, config)
  }

  delete = (url: string, config?: any) => {
    if (this.getAuthToken()) {
      config = this.getConfig(config)
    }
    return this.ensureInstance().delete(url, config)
  }

  setAuthToken = (token: string) => {
    sessionStorage.setItem(ACCESS_TOKEN_KEY, token)
  }

  getAuthToken = () => {
    return sessionStorage.getItem(ACCESS_TOKEN_KEY) || ''
  }

  getApiBaseUrl() {
    // The axios client already prefixes API_BASE_URL (VITE_API_BASE_URL, or
    // http://localhost:9000 by default), so services keep passing relative
    // endpoints like 'auth/signin' unchanged.
    return ''
  }
}

const apiConfigInstance = new ApiConfig()
export default apiConfigInstance as any
