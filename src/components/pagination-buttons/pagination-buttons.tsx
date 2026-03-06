import { useEffect, useMemo, type FC } from 'react'
import { Box, Button, IconButton, Typography } from '@mui/material'
import { getVisiblePages } from './pagination-buttons.utils'
import { useSearchParams } from 'react-router-dom'
import { tableStore } from '@stores/tableStore'
import arrowLeft from '@images/arrow-left.svg'
import { COLORS } from '@theme/colors'

interface Props {
  totalPages: number
}

export const PaginationButtons: FC<Props> = ({ totalPages }) => {
  const [searchParams, setSearchParams] = useSearchParams()

  const currentPage = Number(searchParams.get('page') ?? 1)

  const pages = useMemo(() => {
    return getVisiblePages(currentPage, tableStore.totalPages)
  }, [currentPage, totalPages])

  const changePage = (page: number) => {
    if (page < 1) {
      return
    }

    if (page > tableStore.totalPages) {
      return
    }

    setSearchParams({ page: String(page) })
  }

  useEffect(() => {
    const page = Number(searchParams.get('page') ?? 1)

    console.log({ page })

    if (page === null) {
      setSearchParams({ page: '1' })
    }
  }, [searchParams, setSearchParams])

  return (
    <Box sx={{ display: 'flex', gap: '8px', alignItems: 'center' }}>
      {currentPage > 1 && (
        <IconButton onClick={() => changePage(currentPage - 1)}>
          <Box
            component="img"
            src={arrowLeft}
            alt="arrow-left-icon"
            sx={{
              width: 24,
              height: 'auto',
            }}
          />
        </IconButton>
      )}

      {pages.map((page) => {
        const isCurrent = page === currentPage
        return (
          <Button
            key={page}
            variant="filled"
            sx={{
              borderRadius: '8px',
              borderColor: COLORS.GRAY_15,
              backgroundColor: isCurrent
                ? COLORS.BLUE_LIGHT
                : COLORS.BLUE_DARK,
              padding: '4.5px 10px',
              minWidth: '30px',
            }}
            onClick={() => changePage(page)}
          >
            <Typography
              variant="body1"
              sx={{
                fontSize: '14px',
                color: COLORS.SOFT_GREEN,
              }}
            >
              {page}
            </Typography>
          </Button>
        )
      })}

      {currentPage < tableStore.totalPages && (
        <IconButton onClick={() => changePage(currentPage + 1)}>
          <Box
            component="img"
            src={arrowLeft}
            alt="arrow-right-icon"
            sx={{
              width: 24,
              height: 'auto',
              transform: 'rotate(180deg)',
            }}
          />
        </IconButton>
      )}
    </Box>
  )
}
