import { makeApiRequest } from '@api/makeRequest'
import type {
  AddProducts,
  GetProductsParams,
  GetProductsResponse,
} from './tableStore.types'

const API = {
  GET_DATA: '/products',
  ADD: 'products/add',
}

export const getProducts = async (params: GetProductsParams) => {
  try {
    const response = await makeApiRequest<
      never,
      GetProductsParams,
      GetProductsResponse
    >({
      method: 'get',
      url: API.GET_DATA,
      params,
    })
    return response
  } catch (err) {
    console.error(err)
    throw err
  }
}

export const addProducts = async (data: AddProducts) => {
  try {
    const response = await makeApiRequest<
      AddProducts,
      never,
      AddProducts
    >({
      method: 'post',
      url: API.ADD,
      data,
    })
    return response
  } catch (err) {
    console.error(err)
    throw err
  }
}
