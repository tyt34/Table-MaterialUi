import { type FC } from 'react'
import {
  Box,
  FormControl,
  FormLabel,
  InputAdornment,
  OutlinedInput,
} from '@mui/material'
import user from '@images/user.svg'
import close from '@images/close.svg'

interface Props {
  value: string
  setValue: (value: string) => void
  label: string
}

export const InputName: FC<Props> = ({ label, setValue, value }) => {
  return (
    <FormControl
      fullWidth
      margin="normal"
      variant="outlined"
    >
      <FormLabel sx={{ mr: 'auto', marginBottom: '12px' }}>
        {label}
      </FormLabel>
      <OutlinedInput
        value={value}
        onChange={(e) => setValue(e.target.value)}
        startAdornment={
          <InputAdornment position="start">
            <Box
              component="img"
              src={user}
              alt="user-input"
              sx={{
                width: 24,
                height: 'auto',
              }}
            />
          </InputAdornment>
        }
        endAdornment={
          value && (
            <InputAdornment position="end">
              <Box
                component="button"
                onClick={() => setValue('')}
                sx={{
                  border: 'none',
                  background: 'transparent',
                  cursor: 'pointer',
                  p: 0,
                  display: 'flex',
                  alignItems: 'center',
                }}
              >
                <Box
                  component="img"
                  src={close}
                  alt="clear-button"
                  sx={{
                    width: '16px',
                    height: 'auto',
                  }}
                />
              </Box>
            </InputAdornment>
          )
        }
      />
    </FormControl>
  )
}
