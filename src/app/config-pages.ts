type PagesType = {
  [key: string]: {
    path: string
    /**
     * Используется для href
     */
    pathForWatch: string
  }
}

export const PAGES: PagesType = {
  AUTH: { path: '/auth', pathForWatch: '#/auth' },
  TABLE: { path: '/table', pathForWatch: '#/table' },
}
