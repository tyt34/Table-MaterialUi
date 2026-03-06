import { makeAutoObservable } from 'mobx'
import { addProducts, getProducts } from './tableStore.api'
import type {
  AddProducts,
  GetProductsParams,
  GetProductsResponse,
  SortModel,
} from './tableStore.types'
import { PAGE_SIZE } from './tableStore.constants'

class TableStore {
  /** Данные таблицы */
  data: GetProductsResponse | null = null

  limit = PAGE_SIZE
  skip = 0
  total = 0
  totalPages = 0

  sortModel: SortModel | null = null

  constructor() {
    makeAutoObservable(this)
  }

  /** Получение данных для формирования таблицы */
  getData = async (params: GetProductsParams) => {
    const response = await getProducts(params)
    this.data = response

    this.limit = response.limit
    this.skip = response.skip
    this.total = response.total

    this.amountTotalPages()

    console.log({ response })
  }

  /** Пересчет количества доступных страниц */
  private amountTotalPages() {
    if (this.limit === 0) {
      this.totalPages = 1
    } else {
      this.totalPages = Math.ceil(this.total / PAGE_SIZE)
    }
  }

  /** Добавляет новый продукт и обновляет таблицу */
  addProduct = async (body: AddProducts) => {
    const response = await addProducts(body)

    console.log({ response })

    // После добавления можно перезагрузить данные таблицы
    // Но тестовый апи так не работает, это чисто для примера
    await this.getData({ limit: this.limit, skip: this.skip })

    return response
  }

  /** Обновление сортировки и повторный запрос данных */
  setSortModel = async (model: SortModel | null) => {
    this.sortModel = model
  }
}

export const tableStore = new TableStore()
