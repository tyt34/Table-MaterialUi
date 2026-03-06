import { useEffect, useRef, useState, type FC } from 'react'
import { Box, LinearProgress } from '@mui/material'

interface Props {
  isLoading: boolean
}

export const ProgressBar: FC<Props> = ({ isLoading }) => {
  const [progress, setProgress] = useState(0)

  const progressRef = useRef(0)
  const timerRef = useRef<number | null>(null)

  useEffect(() => {
    if (isLoading) {
      progressRef.current = 0
      setProgress(0)
      timerRef.current = setInterval(() => {
        // плавное увеличение
        progressRef.current += 2
        // пока загрузка не закончилась
        if (progressRef.current > 90) {
          progressRef.current = 90
        }
        setProgress(progressRef.current)
      }, 50)
    } else {
      if (timerRef.current) {
        clearInterval(timerRef.current)
      }
      setProgress(100)
      const timeout = setTimeout(() => setProgress(0), 300)
      return () => {
        clearTimeout(timeout)
      }
    }

    return () => {
      if (timerRef.current) {
        clearInterval(timerRef.current)
      }
    }
  }, [isLoading])

  return (
    <>
      {isLoading && (
        <Box
          sx={{
            position: 'fixed',
            top: '50%',
            left: '50%',
            transform: 'translate(-50%, -50%)',
            width: '300px',
            zIndex: 9999,
          }}
        >
          <LinearProgress
            sx={{
              height: '6px',
              borderRadius: '3px',
            }}
            color="success"
            value={progress}
            variant="determinate"
          />
        </Box>
      )}
    </>
  )
}
