import { COLORS } from '@theme/colors'

export const styles = {
  main: {
    minHeight: '100vh',
    display: 'flex',
    alignItems: 'center',
    justifyContent: 'center',
    background: COLORS.GRAY_4,
  },
  sectionOne: {
    p: '5px',
    borderRadius: '40px',
    backgroundColor: COLORS.WHITE,
  },
  sectionTwo: {
    p: '1px',
    borderRadius: '34px',
    background: `
      linear-gradient(
        180deg,
        ${COLORS.GRAY_2} 0%,
        ${COLORS.GRAY_2} 60%,
        ${COLORS.GRAY_5} 90%,
        ${COLORS.WHITE} 100%
      )
    `,
  },
  card: {
    padding: '55px 63px 20px 63px',
    borderRadius: '34px',
    textAlign: 'center',
    background: `
      linear-gradient(
        180deg,
        ${COLORS.GRAY_6} 0%,
        ${COLORS.GRAY_6} 60%,
        ${COLORS.GRAY_7} 90%,
        ${COLORS.WHITE} 100%
      )
    `,
  },
  imgLogo: {
    width: '63px',
    height: 'auto',
    marginBottom: '32px',
  },
  h1: {
    marginBottom: '18px',
    textShadow: `0 2px 0 ${COLORS.GRAY_8}`,
  },
  textBody2: {
    background: `linear-gradient(180deg, ${COLORS.GRAY_9} 0%, ${COLORS.GRAY_10} 100%)`,
    WebkitBackgroundClip: 'text',
    WebkitTextFillColor: 'transparent',
    letterSpacing: '12%',
    lineHeight: '150%',
    marginBottom: '24px',
  },
  checkbox: {
    transform: 'scale(1.3)',
    // marginLeft: '4px',
    // marginTop: '4px',
  },
  checkboxWrapper: {
    mt: 1,
    display: 'flex',
    justifyContent: 'flex-start',
  },
  button: {
    marginTop: '18px',
  },
  orSection: {
    marginTop: '22px',
    marginBottom: '39px',
  },
  textOr: {
    background: `linear-gradient(180deg, ${COLORS.GRAY_11} 0%, ${COLORS.GRAY_10} 100%)`,
    WebkitBackgroundClip: 'text',
    WebkitTextFillColor: 'transparent',
  },
  textForLink: {
    color: COLORS.BLUE_DARK,
    textDecoration: 'none',
    borderBottom: `2px solid ${COLORS.BLUE_DARK}`,
    pb: '0px',
  },
}
