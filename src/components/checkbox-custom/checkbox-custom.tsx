import { Box } from '@mui/material'
import { COLORS } from '@theme/colors'

interface CustomCheckboxProps {
  checked: boolean
  onChange: (checked: boolean) => void
  size?: string
  borderRadius?: string
  color?: string
  checkedColor?: string
  indeterminate?: boolean
  /** цвет частично выбранного чекбокса */
  indeterminateColor?: string
}

export const CustomCheckbox = ({
  checked,
  onChange,
  size = '22px',
  borderRadius = '4px',
  color = COLORS.GRAY_18,
  checkedColor = COLORS.BLUE_4,
  indeterminate = false,
  indeterminateColor = '#90caf9',
}: CustomCheckboxProps) => {
  let backgroundColor = 'transparent'
  if (indeterminate) {
    backgroundColor = indeterminateColor
  } else if (checked) {
    backgroundColor = checkedColor
  }

  return (
    <Box
      onClick={() => onChange(!checked)}
      sx={{
        width: size,
        height: size,
        border: `2px solid ${color}`,
        borderRadius: borderRadius,
        cursor: 'pointer',
        transition: 'background-color 0.2s',
        bgcolor: backgroundColor,
      }}
    />
  )
}
