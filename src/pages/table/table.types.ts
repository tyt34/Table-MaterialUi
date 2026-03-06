import type { Dispatch, SetStateAction } from 'react'

export interface CreateTableColumnsProps {
  selectedRows: number[]
  setSelectedRows: Dispatch<SetStateAction<number[]>>
}
