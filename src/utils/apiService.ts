import axios, { type AxiosRequestConfig, type Method } from 'axios'
import { API_BASE_URL } from '../config/urls'

export function apiReq(
  endPoint: string,
  data: unknown = null,
  method: Method = 'get',
  headers: Record<string, string> = {},
): Promise<unknown> {
  return new Promise((resolve, reject) => {
    const url = endPoint.startsWith('http') ? endPoint : `${API_BASE_URL}${endPoint}`

    const axiosPayload: AxiosRequestConfig = {
      method,
      url,
      headers: {
        'Content-Type': 'application/json',
        ...headers,
      },
    }

    if (data != null) {
      if (method === 'get') {
        axiosPayload.params = data
      } else {
        axiosPayload.data = data
      }
    }

    axios(axiosPayload)
      .then((result) => {
        const responseData = result.data
        if (responseData?.status === false) {
          return reject(responseData)
        }
        return resolve(responseData)
      })
      .catch((error) => {
        reject(error?.response?.data ?? error)
      })
  })
}

export function apiGet(
  endPoint: string,
  data: unknown = null,
  headers: Record<string, string> = {},
) {
  return apiReq(endPoint, data, 'get', headers)
}
