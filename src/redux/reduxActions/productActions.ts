import { GET_PRODUCTS_URL } from '../../config/urls'
import type { Product } from '../../types/product'
import { apiGet } from '../../utils/apiService'

export const getProductsApi = (): Promise<Product[]> => {
  return new Promise((resolve, reject) => {
    apiGet(GET_PRODUCTS_URL)
      .then((res) => resolve(res as Product[]))
      .catch((error) => reject(error))
  })
}
