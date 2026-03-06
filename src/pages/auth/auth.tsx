import {
  Box,
  Button,
  Card,
  Checkbox,
  Container,
  FormControlLabel,
  Link,
  Typography,
} from '@mui/material'
import { ThemeProvider } from '@mui/material/styles'
import { COLORS } from '@theme/colors'
import { THEME_PAGE_AUTH } from './auth.constants'
import { useState, type ChangeEvent, type FormEvent } from 'react'
import logo from '@images/logo.svg'
import { InputPassword } from '@components/input-password'
import { InputName } from '@components/input-name'
import { observer } from 'mobx-react-lite'
import { authStore } from '@stores/authStore'
import { useNavigate } from 'react-router-dom'
import { PAGES } from '@app/config-pages'
import { LOGIN_KEY } from '@constants/tokens'
import { styles } from './auth.styles'

export const AuthPage = observer(() => {
  const navigate = useNavigate()
  const [remember, setRemember] = useState<boolean>(false)

  const { login, password, setLogin, setPassword, submitAuth } =
    authStore

  const handleSubmit = async (e: FormEvent) => {
    e.preventDefault()

    const data = await submitAuth()

    if (remember) {
      localStorage.setItem(LOGIN_KEY, data.accessToken)
    } else {
      sessionStorage.setItem(LOGIN_KEY, data.accessToken)
      localStorage.removeItem(LOGIN_KEY)
    }

    if (data) {
      setLogin('')
      setPassword('')
      navigate(PAGES.TABLE.path)
    }
  }

  const isFormValid = login.trim() !== '' && password.trim() !== ''

  const handleCheckbox = (e: ChangeEvent<HTMLInputElement>) => {
    setRemember(e.target.checked)
  }

  return (
    <ThemeProvider
      theme={THEME_PAGE_AUTH}
      key="auth-theme"
    >
      <Box sx={styles.main}>
        <Container sx={{ width: '630px' }}>
          {/* Первый внешний белый бордер */}
          <Box sx={styles.sectionOne}>
            {/* Второй внешний перетекающий серый бордер */}
            <Box sx={styles.sectionTwo}>
              <Card sx={styles.card}>
                <Box
                  component="img"
                  src={logo}
                  alt="Logo"
                  sx={styles.imgLogo}
                />

                <Typography
                  variant="h1"
                  fontWeight={600}
                  sx={styles.h1}
                >
                  Добро пожаловать!
                </Typography>

                <Typography
                  variant="body2"
                  sx={styles.textBody2}
                >
                  Пожалуйста, авторизуйтесь
                </Typography>

                <Box
                  component="form"
                  onSubmit={handleSubmit}
                >
                  <InputName
                    label="Логин"
                    setValue={setLogin}
                    value={login}
                  />

                  <InputPassword
                    label="Пароль"
                    setValue={setPassword}
                    value={password}
                  />

                  <FormControlLabel
                    control={
                      <Checkbox
                        sx={styles.checkbox}
                        checked={remember}
                        onChange={handleCheckbox}
                      />
                    }
                    label={
                      <Typography
                        variant="body2"
                        color="text.secondary"
                      >
                        Запомнить данные
                      </Typography>
                    }
                    sx={styles.checkboxWrapper}
                  />

                  <Button
                    type="submit"
                    variant="outlinedCustom"
                    color="primary"
                    fullWidth
                    disabled={!isFormValid}
                    sx={styles.button}
                  >
                    Войти
                  </Button>

                  <Box
                    sx={styles.orSection}
                    display="flex"
                    alignItems="center"
                    gap={2}
                  >
                    <Box
                      flex={1}
                      height="1px"
                      bgcolor={COLORS.GRAY_2}
                    />
                    <Typography
                      variant="body2"
                      sx={styles.textOr}
                    >
                      или
                    </Typography>
                    <Box
                      flex={1}
                      height="1px"
                      bgcolor={COLORS.GRAY_2}
                    />
                  </Box>

                  <Typography
                    variant="body2"
                    color={COLORS.GRAY_3}
                  >
                    Нет аккаунта?{' '}
                    <Link
                      href="#"
                      sx={styles.textForLink}
                    >
                      Создать
                    </Link>
                  </Typography>
                </Box>
              </Card>
            </Box>
          </Box>
        </Container>
      </Box>
    </ThemeProvider>
  )
})
