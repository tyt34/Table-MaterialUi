import { AuthPage, TablePage } from '../pages'
import { authStore } from '@stores/authStore'
import { HashRouter, Navigate, Route, Routes } from 'react-router-dom'
import { LOGIN_KEY } from '@constants/tokens'
import { PAGES } from './config-pages'
import { useEffect, type JSX } from 'react'

import './app.style.scss'

type ConfigRoutes = {
  key: string | number
  path: string | undefined
  element: JSX.Element
}[]

function App() {
  const { setAccessToken } = authStore

  const configRoutes: ConfigRoutes = [
    {
      key: 'first',
      path: '/',
      element: (
        <Navigate
          replace
          to={PAGES.AUTH.path}
        />
      ),
    },
    {
      key: 1,
      path: PAGES.AUTH.path,
      element: <AuthPage />,
    },
    {
      key: 2,
      path: PAGES.TABLE.path,
      element: <TablePage />,
    },
  ]

  useEffect(() => {
    const token =
      localStorage.getItem(LOGIN_KEY) ||
      sessionStorage.getItem(LOGIN_KEY)

    if (token) {
      setAccessToken(token)
    }
  }, [])

  return (
    <section className="app">
      <HashRouter basename={'/'}>
        <Routes>
          {configRoutes.map((route) => {
            return (
              <Route
                key={route.key}
                path={route.path}
                element={route.element}
              />
            )
          })}
        </Routes>
      </HashRouter>
    </section>
  )
}

export default App
