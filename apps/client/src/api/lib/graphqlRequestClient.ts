import crossFetch from 'cross-fetch'
import { GraphQLClient } from 'graphql-request'
import { JwtCookieStorage } from '~/src/api/auth/context/JwtCookieStorage'

/**
 * A stored JWT that the API no longer accepts (e.g. issued before the Strapi 5 upgrade)
 * makes every request fail with 401, even for public data. Drop it and retry anonymously.
 */
const fetchWithStaleJwtFallback: typeof crossFetch = async (input, init) => {
  const response = await crossFetch(input, init)
  const headers = new Headers(init?.headers)
  if (response.status !== 401 || !headers.has('Authorization')) {
    return response
  }
  new JwtCookieStorage().delete()
  headers.delete('Authorization')
  return crossFetch(input, { ...init, headers })
}

export const useGraphqlRequestClient = () => {
  return new GraphQLClient(process.env.GRAPHQL_API_URL as string, {
    fetch: fetchWithStaleJwtFallback,
    headers: () => {
      const jwt = new JwtCookieStorage().get()
      const requestHeaders: Record<string, string> = {}
      if (jwt) {
        requestHeaders.Authorization = `Bearer ${jwt}`
      }
      return requestHeaders
    },
  })
}
