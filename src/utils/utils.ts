import { createTheme, type Theme } from '@mui/material'

export const addTextSettingTheme = (font: string, theme: Theme) => {
  return createTheme({
    ...theme,
    typography: {
      ...theme.typography,
      body1: { ...theme.typography.body1, fontFamily: font },
      body2: { ...theme.typography.body2, fontFamily: font },
      button: { ...theme.typography.button, fontFamily: font },
      caption: { ...theme.typography.caption, fontFamily: font },
      fontFamily: font,
      h1: { ...theme.typography.h1, fontFamily: font },
      h2: { ...theme.typography.h2, fontFamily: font },
      h3: { ...theme.typography.h3, fontFamily: font },
      h4: { ...theme.typography.h4, fontFamily: font },
      h5: { ...theme.typography.h5, fontFamily: font },
      h6: { ...theme.typography.h6, fontFamily: font },
      overline: {
        ...theme.typography.overline,
        fontFamily: font,
      },
      subtitle1: {
        ...theme.typography.subtitle1,
        fontFamily: font,
      },
      subtitle2: {
        ...theme.typography.subtitle2,
        fontFamily: font,
      },
    },
  })
}
