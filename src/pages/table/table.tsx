import {
  Box,
  Button,
  Typography,
  TextField,
  InputAdornment,
} from '@mui/material'
import {
  createTableColumns,
  SELECT_PROPS,
  THEME_PAGE_TABLE,
} from './table.constants'
import {
  useEffect,
  useMemo,
  useState,
  type ChangeEvent,
  type KeyboardEvent,
} from 'react'
import { DataGrid } from '@mui/x-data-grid'
import { ModalAppProduct } from './components'
import { observer } from 'mobx-react-lite'
import { PAGE_SIZE } from '@stores/tableStore/tableStore.constants'
import { PaginationButtons } from '@components/pagination-buttons'
import { ProgressBar } from '@components/progress-bar'
import { styles } from './table.styles'
import { tableStore } from '@stores/tableStore'
import { ThemeProvider } from '@mui/material/styles'
import { useSearchParams } from 'react-router-dom'
import plusCircle from '@images/plus-circle.svg'
import reload from '@images/reload.svg'
import search from '@images/search.svg'
import type { GridRowParams } from '@mui/x-data-grid'
import type { GridSortModel } from '@mui/x-data-grid'
import type { Product } from '@stores/tableStore/tableStore.types'

export const TablePage = observer(() => {
  const { getData, data, totalPages, sortModel, setSortModel } =
    tableStore
  const [selectedRows, setSelectedRows] = useState<number[]>([])
  const [searchParams, setSearchParams] = useSearchParams()
  const [isLoading, setIsLoading] = useState(false)
  const [searchValue, setSearchValue] = useState('')
  const [skip, setSkip] = useState(0)
  const [openModal, setOpenModal] = useState<boolean>(false)

  const handleKeyPress = (e: KeyboardEvent<HTMLInputElement>) => {
    if (e.key === 'Enter') {
      setSearchParams({ page: '1' })
    }
  }

  useEffect(() => {
    const page = Number(searchParams.get('page') ?? 1)
    const newSkip = (page - 1) * PAGE_SIZE
    setSkip(newSkip)

    const fetchData = async () => {
      setIsLoading(true)
      await getData({
        limit: PAGE_SIZE,
        skip: newSkip,
        select: SELECT_PROPS,
        order: sortModel?.order,
        sortBy: sortModel?.sortBy,
        q: searchValue,
      })
      setIsLoading(false)
    }

    fetchData()
  }, [searchParams, sortModel])

  useEffect(() => {
    if (!data) {
      return
    }

    const page = Number(searchParams.get('page') ?? 1)
    const newSkip = (page - 1) * PAGE_SIZE
    setSkip(newSkip)
    // Если skip больше чем всего элементов, возвращаем на страницу 1
    if (skip >= data.total) {
      setSearchParams({ page: '1' }, { replace: true })
    }
  }, [data, searchParams, setSearchParams])

  const tableColumns = useMemo(
    () =>
      createTableColumns({
        selectedRows,
        setSelectedRows,
      }),
    [selectedRows],
  )

  const onCloseModal = () => {
    setOpenModal(false)
  }

  const handleChangeSearch = (
    e: ChangeEvent<HTMLInputElement | HTMLTextAreaElement>,
  ) => {
    setSearchValue(e.target.value)
  }

  const onOpenModal = () => {
    setOpenModal(true)
  }

  /**
   * Обрабатывает клик по строке таблицы.
   * Если строка уже выбрана, снимает её с выделения.
   * Если не выбрана — добавляет в список выбранных.
   * Используется для подсветки строк и управления selectedRows.
   */
  const handleRowClick = (params: GridRowParams<Product>) => {
    const id = params.row.id
    if (selectedRows.includes(id)) {
      setSelectedRows((prev) => prev.filter((rowId) => rowId !== id))
    } else {
      setSelectedRows((prev) => [...prev, id])
    }
  }

  /**
   * Возвращает CSS-класс для строки таблицы.
   * Если строка выбрана (есть в selectedRows), добавляется класс 'selected-row' для подсветки.
   */
  const getTableRowClass = (params: GridRowParams<Product>) => {
    return selectedRows.includes(params.row.id) ? 'selected-row' : ''
  }

  const tableSortChange = (model: GridSortModel) => {
    if (model.length > 0) {
      const { field, sort } = model[0]
      setSortModel({ order: sort, sortBy: field })
    } else {
      setSortModel(null)
    }
  }

  return (
    <ThemeProvider
      theme={THEME_PAGE_TABLE}
      key="table-theme"
    >
      <ModalAppProduct
        open={openModal}
        onClose={onCloseModal}
      />
      <ProgressBar isLoading={isLoading} />

      <Box>
        <Box sx={styles.topLine} />

        <Box sx={styles.sectionSearch}>
          <Typography
            variant="h3"
            sx={styles.bold}
          >
            Товары
          </Typography>

          <TextField
            size="small"
            placeholder="Найти"
            sx={styles.searchInput}
            onKeyDown={handleKeyPress}
            value={searchValue}
            onChange={handleChangeSearch}
            slotProps={{
              input: {
                startAdornment: (
                  <InputAdornment
                    position="start"
                    sx={styles.searchInputSection}
                  >
                    <Box
                      component="img"
                      src={search}
                      alt="search-icon"
                      sx={styles.iconSize1}
                    />
                  </InputAdornment>
                ),
              },
            }}
          />
        </Box>

        <Box sx={styles.bottomLine} />

        <Box sx={styles.bottomSection}>
          <Box sx={styles.sectionButtons}>
            <Typography
              variant="h6"
              sx={styles.bold}
            >
              Все позиции
            </Typography>

            <Box sx={styles.rightButtons}>
              <Button
                variant="outlined"
                sx={styles.buttonReload}
              >
                <Box
                  component="img"
                  src={reload}
                  alt="reload-icon"
                  sx={styles.iconSize2}
                />
              </Button>

              <Button
                variant="filled"
                sx={styles.buttonAdd}
                onClick={onOpenModal}
              >
                <Box
                  component="img"
                  src={plusCircle}
                  alt="plus-circle-icon"
                  sx={styles.iconSize2}
                />
                <Typography
                  variant="body1"
                  sx={styles.textButtonAdd}
                >
                  Добавить
                </Typography>
              </Button>
            </Box>
          </Box>

          <Box sx={styles.tableWrapper}>
            <DataGrid<Product>
              rows={data?.products}
              columns={tableColumns}
              pageSizeOptions={[20]}
              checkboxSelection={false}
              hideFooterSelectedRowCount
              hideFooter
              disableColumnMenu
              rowHeight={71}
              onRowClick={handleRowClick}
              getRowClassName={getTableRowClass}
              onSortModelChange={tableSortChange}
            />
          </Box>

          <Box
            mt={2}
            sx={styles.paginationSection}
          >
            <Box>
              <Typography
                component="span"
                variant="body1"
                sx={styles.spanRobotoGray}
              >
                Показано{' '}
              </Typography>
              <Typography
                component="span"
                variant="body1"
                sx={styles.spanRobotoBlack}
              >
                {skip + 1}
              </Typography>
              <Typography
                component="span"
                variant="body1"
                sx={styles.spanRobotoBlack}
              >
                -
              </Typography>
              <Typography
                component="span"
                variant="body1"
                sx={styles.spanRobotoBlack}
              >
                {Math.min(skip + PAGE_SIZE, data?.total ?? 0)}
              </Typography>{' '}
              <Typography
                component="span"
                variant="body1"
                sx={styles.spanRobotoGray}
              >
                из
              </Typography>{' '}
              <Typography
                component="span"
                variant="body1"
                sx={styles.spanRobotoBlack}
              >
                {data?.total}
              </Typography>
            </Box>

            <PaginationButtons totalPages={totalPages} />
          </Box>
        </Box>
      </Box>
    </ThemeProvider>
  )
})
