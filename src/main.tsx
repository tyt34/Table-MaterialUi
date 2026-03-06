import { createRoot } from 'react-dom/client'
import { StrictMode } from 'react'
import { ToastContainer } from 'react-toastify'
import App from './app/app.tsx'

import './index.scss'

createRoot(document.getElementById('root')!).render(
  <StrictMode>
    <ToastContainer
      position="top-right"
      autoClose={5000}
      hideProgressBar={false}
      newestOnTop
      closeOnClick
      pauseOnHover
      theme="colored"
    />
    <App />
  </StrictMode>,
)
