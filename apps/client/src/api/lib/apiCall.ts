import axios from 'axios'
import { JwtCookieStorage } from '~/src/api/auth/context/JwtCookieStorage'

interface ApiCallOptions {
  useJwt: boolean
}

const defaultApiCallOptions: ApiCallOptions = {
  useJwt: true
}

export const useApiCall = (options = defaultApiCallOptions) => {
  const apiCall = axios.create({
    baseURL: process.env.API_URL,
    headers: {
      // Strapi 5: keep the v4 response shape ({ data: { id, attributes } })
      'Strapi-Response-Format': 'v4',
    },
  })

  if (options.useJwt) {
    apiCall.interceptors.request.use((config) => {
      const jwtStorage = new JwtCookieStorage()
      const jwt = jwtStorage.get()

      if (jwt) {
      config.headers!.Authorization = `Bearer ${jwt}`
      }

      return config
    })

    // A stored JWT the API no longer accepts (e.g. issued before the Strapi 5 upgrade)
    // makes every request fail with 401, even for public data. Drop it and retry anonymously.
    apiCall.interceptors.response.use(undefined, async (error) => {
      const config = error.config
      if (error.response?.status === 401 && config?.headers?.Authorization && !config._jwtRetried) {
        new JwtCookieStorage().delete()
        config._jwtRetried = true
        delete config.headers.Authorization
        return apiCall.request(config)
      }
      return Promise.reject(error)
    })
  }

  return apiCall
}

export type IApiCall = ReturnType<typeof useApiCall>
