import { createTheme } from '@mui/material/styles'
import { COLORS } from './colors'
import type {} from '@mui/x-data-grid/themeAugmentation'

export const THEME_DEFAULT = createTheme({
  typography: {
    fontWeightRegular: 400,
    fontWeightMedium: 500,
    fontWeightBold: 700,
    h1: {
      fontSize: '40px',
      color: COLORS.BLACK,
      lineHeight: '110%',
      letterSpacing: '5.5%',
    },
    h3: {
      fontSize: '24px',
      color: COLORS.BLACK,
    },
    body2: {
      fontSize: '18px',
      color: COLORS.GRAY,
    },
  },
  components: {
    MuiDataGrid: {
      styleOverrides: {
        root: {
          border: 'none',
          '--DataGrid-rowBorderColor': COLORS.GRAY_17,
          '& .MuiDataGrid-columnHeader:focus-within, & .MuiDataGrid-cell:focus-within':
            {
              outline: 'none',
              boxShadow: 'none',
            },
        },
        row: {
          cursor: 'pointer',

          '&.selected-row::before': {
            content: '""',
            position: 'absolute',
            left: 0,
            top: 0,
            bottom: 0,
            width: 4,
            backgroundColor: COLORS.BLUE_4,
          },

          '&.Mui-selected': {
            backgroundColor: 'transparent',
          },

          '&.Mui-selected:hover': {
            backgroundColor: 'transparent',
          },
        },

        columnHeaderTitle: {
          color: COLORS.GRAY_18,
          fontWeight: 'bold',
          fontSize: '16px',
        },
        cell: {
          borderBottom: `1px solid ${COLORS.GRAY_17}`,
        },
        columnSeparator: {
          display: 'none',
        },
        columnHeader: {
          outline: 'none',
          '&:focus': {
            outline: 'none',
          },
          '&.Mui-focusVisible': {
            outline: 'none',
          },
        },
      },
    },
    MuiCheckbox: {
      styleOverrides: {
        root: {
          color: COLORS.GRAY_12,
          '&.Mui-checked': {
            color: COLORS.BLUE_DARK,
          },
          '&.Mui-disabled': {
            color: COLORS.PINK,
          },
        },
      },
    },
    MuiCard: {
      styleOverrides: {
        root: {
          boxShadow: 'none',
        },
      },
    },
    MuiButton: {
      variants: [
        {
          props: { variant: 'filled' },
          style: {
            backgroundColor: COLORS.BLUE_2,
            color: COLORS.WHITE,
            borderRadius: 8,
            textTransform: 'none',
            fontWeight: 500,
            fontSize: 16,
            padding: '12px 24px',
            '&:hover': {
              backgroundColor: COLORS.BLUE_3,
            },
          },
        },
        {
          props: { variant: 'outlinedCustom' },
          style: {
            height: 54,
            border: '2px solid',
            borderColor: COLORS.BLUE_LIGHT,
            backgroundColor: COLORS.BLUE_DARK,
            color: COLORS.WHITE,
            borderRadius: 8,
            textTransform: 'none',
            fontWeight: 500,
            fontSize: 18,
            padding: '0 24px',
            transition: 'all 0.3s ease',
            position: 'relative',
            overflow: 'hidden',
            '&:hover': {
              borderColor: COLORS.BLUE_LIGHT,
              background: `linear-gradient(270deg, ${COLORS.BLUE_LIGHT}, ${COLORS.BLUE_1}, ${COLORS.PINK})`,
              backgroundSize: '600% 600%',
              animation: 'gradientShift 3s ease infinite',
            },
            '@keyframes gradientShift': {
              '0%': { backgroundPosition: '0% 50%' },
              '50%': { backgroundPosition: '100% 50%' },
              '100%': { backgroundPosition: '0% 50%' },
            },
          },
        },
      ],
    },
    MuiFormLabel: {
      styleOverrides: {
        root: {
          fontSize: '18px',
          color: COLORS.BLACK,
        },
      },
    },
    MuiOutlinedInput: {
      styleOverrides: {
        root: {
          '&:hover .MuiOutlinedInput-notchedOutline': {
            borderColor: COLORS.PINK,
          },
        },
        input: {
          fontSize: '18px',
          fontWeight: 500,
          paddingTop: '14.5px',
          paddingBottom: '14.5px',
        },
        notchedOutline: {
          borderRadius: '12px',
          borderColor: COLORS.GRAY_2,
        },
      },
    },
  },
})
