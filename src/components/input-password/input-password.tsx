import { useState, type FC } from 'react'
import {
  Box,
  FormControl,
  FormLabel,
  InputAdornment,
  OutlinedInput,
} from '@mui/material'
import lock from '@images/lock.svg'
import eyeOff from '@images/eye-off.svg'
import eyeOn from '@images/eye-on.svg'

interface Props {
  value: string
  setValue: (value: string) => void
  label: string
}

export const InputPassword: FC<Props> = ({
  label,
  setValue,
  value,
}) => {
  const [showPassword, setShowPassword] = useState(false)

  const handleTogglePassword = () => {
    setShowPassword((prev) => !prev)
  }

  return (
    <FormControl
      fullWidth
      margin="normal"
      variant="outlined"
    >
      <FormLabel sx={{ mb: 0.5, mr: 'auto' }}>{label}</FormLabel>
      <OutlinedInput
        type={showPassword ? 'text' : 'password'}
        value={value}
        onChange={(e) => setValue(e.target.value)}
        startAdornment={
          <InputAdornment position="start">
            <Box
              component="img"
              src={lock}
              alt="lock-input"
              sx={{
                width: 24,
                height: 'auto',
              }}
            />
          </InputAdornment>
        }
        endAdornment={
          <InputAdornment position="end">
            <Box
              component="button"
              type="button"
              onClick={handleTogglePassword}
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
                src={showPassword ? eyeOn : eyeOff}
                alt={showPassword ? 'hide password' : 'show password'}
                sx={{
                  width: '24px',
                  height: 'auto',
                }}
              />
            </Box>
          </InputAdornment>
        }
      />
    </FormControl>
  )
}
