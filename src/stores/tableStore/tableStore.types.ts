import type { GridSortDirection } from '@mui/x-data-grid'

interface Review {
  rating: number
  comment: string
  date: string
  reviewerName: string
  reviewerEmail: string
}

interface Dimensions {
  width: number
  height: number
  depth: number
}

interface Meta {
  createdAt: string
  updatedAt: string
  barcode: string
  qrCode: string
}

export interface Product {
  id: number
  title: string
  description: string
  category: string
  price: number
  discountPercentage: number
  rating: number
  stock: number
  tags: string[]
  brand: string
  sku: string
  weight: number
  dimensions: Dimensions
  warrantyInformation: string
  shippingInformation: string
  availabilityStatus: string
  reviews: Review[]
  returnPolicy: string
  minimumOrderQuantity: number
  meta: Meta
  images: string[]
  thumbnail: string
}

export interface Pagination {
  total: number
  skip: number
  limit: number
}

export interface GetProductsResponse extends Pagination {
  products: Product[]
}

export type SortOrder = 'asc' | 'desc'

export interface GetProductsParams {
  /**
   * Сколько элементов вернуть в ответе.
   * Используется для ограничения количества данных (pagination).
   *
   * Пример:
   * limit = 10 → вернётся 10 товаров.
   * limit = 0 → API вернёт все товары.
   */
  limit?: number

  /**
   * Сколько элементов пропустить в начале списка.
   * Используется для пагинации.
   *
   * Формула обычно такая:
   * skip = (page - 1) * limit
   *
   * Пример:
   * page 1 → skip = 0
   * page 2 → skip = 10
   * page 3 → skip = 20
   */
  skip?: number

  /**
   * Какие поля вернуть от API.
   * Передаются строкой через запятую.
   *
   * Пример:
   * select = 'title,price'
   *
   * Это уменьшает размер ответа.
   */
  select?: string

  /**
   * Поле, по которому нужно сортировать результат.
   *
   * Примеры:
   * sortBy = 'title'
   * sortBy = 'price'
   */
  sortBy?: string

  /**
   * Порядок сортировки.
   *
   * asc  → по возрастанию
   * desc → по убыванию
   */
  order?: GridSortDirection

  /**
   * Поисковый запрос.
   * Используется в endpoint:
   * /products/search?q=...
   *
   * Пример:
   * q = 'phone'
   */
  q?: string
}

export interface AddProducts {
  title: string
  price: number
  brand: string
  sku: string
}

export interface SortModel {
  sortBy?: string
  order?: GridSortDirection
  // order?: SortOrder
}
