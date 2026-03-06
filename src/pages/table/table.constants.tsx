import '@fontsource/cairo'
// только он не применяется, так как я не смог найти этот шрифт для кирилицы
import { Box, Button, IconButton, Typography } from '@mui/material'
import MoreVertIcon from '@mui/icons-material/MoreVert'
import { THEME_DEFAULT } from '@theme/theme'
import { addTextSettingTheme } from '@utils/utils'
import type { GridColDef, GridRenderCellParams } from '@mui/x-data-grid'
import { CustomCheckbox } from '@components/checkbox-custom'
import { COLORS } from '@theme/colors'
import plus from '@images/plus.svg'
import type { CreateTableColumnsProps } from './table.types'
import type { Product } from '@stores/tableStore/tableStore.types'

const FONT = '"Cairo", "Arial", sans-serif'

export const THEME_PAGE_TABLE = addTextSettingTheme(FONT, THEME_DEFAULT)

// export const THEME_PAGE_TABLE = {
//   ...baseTheme,
//   components: {
//     ...baseTheme.components,
//     MuiCheckbox: {
//       styleOverrides: {
//         root: {
//           color: COLORS.GRAY_18,
//           '&.Mui-checked': {
//             color: COLORS.BLUE_DARK,
//           },
//           '&.Mui-disabled': {
//             color: COLORS.PINK,
//           },
//         },
//       },
//     },
//   },
// }

export const createTableColumns = ({
  setSelectedRows,
  selectedRows,
}: CreateTableColumnsProps): GridColDef<Product>[] => {
  return [
    {
      field: 'select',
      headerName: '',
      width: 50,
      sortable: false,
      filterable: false,
      renderHeader: () => {
        const allSelected =
          selectedRows.length === TABLE_ROWS.length &&
          TABLE_ROWS.length > 0

        const someSelected =
          selectedRows.length > 0 &&
          selectedRows.length < TABLE_ROWS.length

        return (
          <Box
            sx={{
              width: '100%',
              height: '100%',
              display: 'flex',
              justifyContent: 'center',
              alignItems: 'center',
              marginLeft: '3px',
            }}
          >
            <CustomCheckbox
              checked={allSelected}
              indeterminate={someSelected}
              onChange={(checked) => {
                if (checked) {
                  setSelectedRows(TABLE_ROWS.map((row) => row.id))
                } else {
                  setSelectedRows([])
                }
              }}
            />
          </Box>
        )
      },
      renderCell: (params: GridRenderCellParams) => (
        <Box
          sx={{
            width: '100%',
            height: '100%',
            display: 'flex',
            justifyContent: 'center',
            alignItems: 'center',
          }}
        >
          <CustomCheckbox
            checked={selectedRows.includes(params.row.id)}
            onChange={(checked) => {
              const id = params.row.id
              if (checked) {
                setSelectedRows((prev) => [...prev, id])
              } else {
                setSelectedRows((prev) =>
                  prev.filter((rowId) => rowId !== id),
                )
              }
            }}
          />
        </Box>
      ),
    },
    {
      field: 'name',
      headerName: 'Наименование',
      flex: 1,
      sortable: false,
      renderCell: (params: GridRenderCellParams<Product>) => {
        return (
          <Box
            sx={{
              display: 'flex',
              alignItems: 'center',
              gap: 1,
              height: '100%',
              width: '100%',
            }}
          >
            {params?.row?.images?.length ? (
              <Box
                component="img"
                src={params.row.images[0]}
                alt="search-icon"
                sx={{
                  width: '48px',
                  height: '48px',
                  borderRadius: '8px',
                  border: `1px solid ${COLORS.GRAY_15}`,
                  flexShrink: 0,
                }}
              />
            ) : (
              <Box
                sx={{
                  width: '48px',
                  height: '48px',
                  bgcolor: COLORS.GRAY_19,
                  borderRadius: '8px',
                  border: `1px solid ${COLORS.GRAY_15}`,
                  flexShrink: 0,
                }}
              />
            )}

            <Box
              sx={{
                display: 'flex',
                flexDirection: 'column',
                justifyContent: 'center',
              }}
            >
              <Typography
                variant="body2"
                sx={{
                  fontSize: '16px',
                  fontWeight: 'bold',
                  color: COLORS.BLACK_3,
                }}
              >
                {params.row.title}
              </Typography>

              <Typography
                variant="caption"
                sx={{
                  fontSize: '14px',
                  color: COLORS.GRAY_18,
                }}
              >
                {params.row.category}
              </Typography>
            </Box>
          </Box>
        )
      },
    },
    {
      field: 'vendor',
      headerName: 'Вендор',
      sortable: false,
      width: 160,
      renderCell: (params: GridRenderCellParams<Product>) => {
        return (
          <Box
            sx={{
              display: 'flex',
              alignItems: 'center',
              gap: 1,
              height: '100%',
              width: '100%',
            }}
          >
            <Typography
              variant="body2"
              sx={{
                fontSize: '16px',
                fontWeight: 'bold',
                color: COLORS.BLACK_4,
                fontFamily: '"Open Sans", sans-serif',
              }}
            >
              {params.row.brand}
            </Typography>
          </Box>
        )
      },
    },
    {
      field: 'sku',
      headerName: 'Артикул',
      sortable: false,
      width: 160,
      renderCell: (params: GridRenderCellParams<Product>) => {
        return (
          <Box
            sx={{
              display: 'flex',
              alignItems: 'center',
              gap: 1,
              height: '100%',
              width: '100%',
            }}
          >
            <Typography
              variant="body2"
              sx={{
                fontSize: '16px',
                color: COLORS.BLACK_4,
                fontFamily: '"Open Sans", sans-serif',
              }}
            >
              {params.row.sku}
            </Typography>
          </Box>
        )
      },
    },
    {
      field: 'rating',
      headerName: 'Оценка',
      width: 125,
      renderCell: (params: GridRenderCellParams<Product>) => {
        const rating = params.row.rating
        const color = rating < 3 ? COLORS.RED : COLORS.BLACK_4
        return (
          <Box
            sx={{
              display: 'flex',
              alignItems: 'center',
              gap: 1,
              height: '100%',
              width: '100%',
            }}
          >
            <Typography
              variant="body2"
              sx={{
                fontSize: '16px',
                color: COLORS.BLACK_4,
                fontFamily: '"Open Sans", sans-serif',
              }}
            >
              <Typography
                component="span"
                variant="body1"
                sx={{
                  fontSize: '16px',
                  color,
                  fontFamily: '"Open Sans", sans-serif',
                }}
              >
                {params.row.rating}
              </Typography>
              /5
            </Typography>
          </Box>
        )
      },
    },
    {
      field: 'price',
      headerName: 'Цена, ₽',
      width: 150,
      renderCell: (params: GridRenderCellParams<Product>) => {
        const price = params.row.price

        // Форматируем цену
        const [integer, fraction] = Number(price)
          .toFixed(2) // 2 знака после запятой
          .split('.') // разделяем на целое и дробное

        const formattedInteger = integer.replace(
          /\B(?=(\d{3})+(?!\d))/g,
          ' ',
        )

        return (
          <Box
            sx={{
              display: 'flex',
              alignItems: 'center',
              height: '100%',
            }}
          >
            <Typography
              variant="body2"
              sx={{
                color: COLORS.BLACK_3,
                fontFamily: '"Roboto Mono", monospace',
                fontSize: '16px',
              }}
            >
              {formattedInteger}
            </Typography>
            <Typography
              variant="body2"
              sx={{
                color: COLORS.GRAY_20,
                marginLeft: '2px',
                fontFamily: '"Roboto Mono", monospace',
                fontSize: '16px',
              }}
            >
              ,{fraction}
            </Typography>
          </Box>
        )
      },
    },
    {
      field: 'actions',
      headerName: '',
      width: 120,
      sortable: false,
      filterable: false,
      renderCell: () => {
        return (
          <Box
            sx={{
              width: '100%',
              height: '100%',
              display: 'flex',
              alignItems: 'center',
              justifyContent: 'center',
              gap: '32px',
            }}
          >
            <Button
              variant="contained"
              size="small"
              sx={{
                width: '52px',
                height: '27px',
                minWidth: '52px',
                borderRadius: '23px',
                backgroundColor: COLORS.BLUE_DARK,
                '&:hover': {
                  backgroundColor: COLORS.PINK,
                },
              }}
            >
              <Box
                component="img"
                src={plus}
                alt="plus-icon"
                sx={{
                  width: 22,
                  height: 'auto',
                }}
              />
            </Button>

            <IconButton
              size="small"
              sx={{
                width: '26px',
                height: '26px',
                borderRadius: '50%',
                border: `2px solid ${COLORS.GRAY_12}`,
                backgroundColor: 'transparent',
                padding: 0,
              }}
            >
              <MoreVertIcon
                fontSize="small"
                sx={{
                  transform: 'rotate(90deg)',
                }}
              />
            </IconButton>
          </Box>
        )
      },
    },
  ]
}

export const TABLE_ROWS = [
  {
    id: 1,
    name: 'USB Флэшка 16GB',
    category: 'Аксессуары',
    vendor: 'Samsung',
    sku: 'RCH45Q1A',
    rating: '2.9',
    price: 48652,
  },
  {
    id: 2,
    name: 'Утюг Braun TexStyle 9',
    category: 'Бытовая техника',
    vendor: 'TexStyle',
    sku: 'DFCHQ1A',
    rating: '4.9',
    price: 4233.55,
  },
  {
    id: 3,
    name: 'Смартфон Apple iPhone 17',
    category: 'Телефоны',
    vendor: 'Apple',
    sku: 'GUYHD2-X4',
    rating: '4.7',
    price: 88625.33,
  },
  {
    id: 4,
    name: 'Игровая консоль PlayStation',
    category: 'Игровые приставки',
    vendor: 'Sony',
    sku: 'HT45Q21',
    rating: '4.17',
    price: 22222.22,
  },
  {
    id: 5,
    name: 'Фен Dyson Supersonic Nural',
    category: 'Электроника',
    vendor: 'Dyson',
    sku: 'FJHHGF-CR4',
    rating: '3.3',
    price: 48652,
  },
  {
    id: 6,
    name: 'USB Флэшка 16GB',
    category: 'Аксессуары',
    vendor: 'Samsung',
    sku: 'RCH45Q1A',
    rating: '4.3',
    price: 48652,
  },
  {
    id: 7,
    name: 'Утюг Braun TexStyle 9',
    category: 'Бытовая техника',
    vendor: 'TexStyle',
    sku: 'DFCHQ1A',
    rating: '4.9',
    price: 4233.55,
  },
  {
    id: 8,
    name: 'Смартфон Apple iPhone 17',
    category: 'Телефоны',
    vendor: 'Apple',
    sku: 'GUYHD2-X4',
    rating: '4.7',
    price: 88625.33,
  },
  {
    id: 9,
    name: 'Игровая консоль PlayStation',
    category: 'Игровые приставки',
    vendor: 'Sony',
    sku: 'HT45Q21',
    rating: '4.17',
    price: 22222.22,
  },
  {
    id: 10,
    name: 'Фен Dyson Supersonic Nural',
    category: 'Электроника',
    vendor: 'Dyson',
    sku: 'FJHHGF-CR4',
    rating: '3.3',
    price: 48652,
  },
  {
    id: 11,
    name: 'USB Флэшка 16GB',
    category: 'Аксессуары',
    vendor: 'Samsung',
    sku: 'RCH45Q1A',
    rating: '4.3',
    price: 48652,
  },
  {
    id: 12,
    name: 'Утюг Braun TexStyle 9',
    category: 'Бытовая техника',
    vendor: 'TexStyle',
    sku: 'DFCHQ1A',
    rating: '4.9',
    price: 4233.55,
  },
  {
    id: 13,
    name: 'Смартфон Apple iPhone 17',
    category: 'Телефоны',
    vendor: 'Apple',
    sku: 'GUYHD2-X4',
    rating: '4.7',
    price: 88625.33,
  },
  {
    id: 14,
    name: 'Игровая консоль PlayStation',
    category: 'Игровые приставки',
    vendor: 'Sony',
    sku: 'HT45Q21',
    rating: '4.17',
    price: 22222.22,
  },
  {
    id: 15,
    name: 'Фен Dyson Supersonic Nural',
    category: 'Электроника',
    vendor: 'Dyson',
    sku: 'FJHHGF-CR4',
    rating: '3.3',
    price: 48652,
  },
  {
    id: 16,
    name: 'USB Флэшка 16GB',
    category: 'Аксессуары',
    vendor: 'Samsung',
    sku: 'RCH45Q1A',
    rating: '4.3',
    price: 48652,
  },
  {
    id: 17,
    name: 'Утюг Braun TexStyle 9',
    category: 'Бытовая техника',
    vendor: 'TexStyle',
    sku: 'DFCHQ1A',
    rating: '4.9',
    price: 4233.55,
  },
  {
    id: 18,
    name: 'Смартфон Apple iPhone 17',
    category: 'Телефоны',
    vendor: 'Apple',
    sku: 'GUYHD2-X4',
    rating: '4.7',
    price: 88625.33,
  },
  {
    id: 19,
    name: 'Игровая консоль PlayStation',
    category: 'Игровые приставки',
    vendor: 'Sony',
    sku: 'HT45Q21',
    rating: '4.17',
    price: 22222.22,
  },
  {
    id: 20,
    name: 'Фен Dyson Supersonic Nural',
    category: 'Электроника',
    vendor: 'Dyson',
    sku: 'FJHHGF-CR4',
    rating: '3.3',
    price: 48652,
  },
]

export const SELECT_PROPS =
  'id,title,category,price,rating,brand,sku,images'
