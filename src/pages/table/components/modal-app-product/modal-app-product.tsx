import {
  Box,
  Button,
  Modal,
  Stack,
  TextField,
  Typography,
} from '@mui/material'
import { tableStore } from '@stores/tableStore'
import { toastSuccess } from '@utils/toast'
import { useState, type FC } from 'react'

interface Props {
  open: boolean
  onClose: () => void
}

export const ModalAppProduct: FC<Props> = ({ onClose, open }) => {
  const { addProduct } = tableStore
  const [name, setName] = useState('')
  const [price, setPrice] = useState('')
  const [vendor, setVendor] = useState('')
  const [sku, setSku] = useState('')

  const handleAdd = () => {
    addProduct({
      brand: vendor,
      price: parseFloat(price),
      sku,
      title: name,
    })

    toastSuccess('You add product. You are greate people')

    onClose()
  }

  return (
    <Modal
      open={open}
      onClose={onClose}
    >
      <Box
        sx={{
          position: 'absolute',
          top: '50%',
          left: '50%',
          transform: 'translate(-50%, -50%)',
          width: 400,
          bgcolor: 'background.paper',
          borderRadius: 2,
          boxShadow: 24,
          p: 4,
        }}
      >
        <Typography
          variant="h6"
          mb={2}
        >
          Добавить товар
        </Typography>
        <Stack spacing={2}>
          <TextField
            label="Наименование"
            value={name}
            onChange={(e) => setName(e.target.value)}
            fullWidth
          />
          <TextField
            label="Цена"
            type="number"
            value={price}
            onChange={(e) => setPrice(e.target.value)}
            fullWidth
          />
          <TextField
            label="Вендор"
            value={vendor}
            onChange={(e) => setVendor(e.target.value)}
            fullWidth
          />
          <TextField
            label="Артикул"
            value={sku}
            onChange={(e) => setSku(e.target.value)}
            fullWidth
          />
          <Button
            variant="contained"
            onClick={handleAdd}
          >
            Добавить
          </Button>
        </Stack>
      </Box>
    </Modal>
  )
}
