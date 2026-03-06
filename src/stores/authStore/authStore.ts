import { makeAutoObservable } from 'mobx'
import { postAuth } from './authStore.api'
import type { AuthResponse } from './authStore.types'

class AuthStore {
  login = ''

  password = ''

  dataAuth: AuthResponse | null = null

  accessToken: string | null = null

  constructor() {
    makeAutoObservable(this)
  }

  setLogin = (value: string) => {
    this.login = value
  }

  setPassword = (value: string) => {
    this.password = value
  }

  setAccessToken = (value: string) => {
    this.accessToken = value
  }

  submitAuth = async () => {
    const response = await postAuth({
      password: this.password,
      username: this.login,
    })
    this.dataAuth = response

    return response
  }
}

export const authStore = new AuthStore()
