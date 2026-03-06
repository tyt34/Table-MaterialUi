import { makeApiRequest } from '@api/makeRequest'
import type { AuthRequest, AuthResponse } from './authStore.types'

const API = {
  POST: '/auth/login',
}

export const postAuth = async (data: AuthRequest) => {
  try {
    const response = await makeApiRequest<
      AuthRequest,
      never,
      AuthResponse
    >({
      method: 'post',
      url: API.POST,
      data,
    })
    return response
  } catch (err) {
    console.error(err)
    throw err
  }
}
