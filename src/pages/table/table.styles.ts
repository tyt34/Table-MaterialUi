import { COLORS } from '@theme/colors'

export const styles = {
  spanRobotoBlack: {
    fontSize: '18px',
    color: COLORS.BLACK_2,
    fontFamily: '"Roboto"',
  },
  spanRobotoGray: {
    fontSize: '18px',
    color: COLORS.GRAY_16,
    fontFamily: '"Roboto"',
  },
  topLine: {
    width: '100%',
    height: '20px',
    backgroundColor: COLORS.GRAY_13,
  },
  sectionSearch: {
    display: 'grid',
    gridTemplateColumns: '400px auto 400px',
    alignItems: 'center',
    padding: '26px 30px',
  },
  searchInput: {
    backgroundColor: COLORS.GRAY_14,
    borderRadius: '8px',
    '& fieldset': {
      borderColor: 'transparent',
    },
    '& .MuiOutlinedInput-input': {
      padding: '12px 20px 12px 8px',
    },
  },
  bottomLine: {
    width: '100%',
    height: '30px',
    backgroundColor: COLORS.GRAY_13,
  },
  sectionButtons: {
    marginBottom: '30px',
    display: 'flex',
    justifyContent: 'space-between',
  },
  buttonReload: {
    borderRadius: '8px',
    width: '42px',
    minWidth: '42px',
    height: '42px',
    borderColor: COLORS.GRAY_15,
    padding: 0,
  },
  buttonAdd: {
    borderRadius: '8px',
    borderColor: COLORS.GRAY_15,
    backgroundColor: COLORS.BLUE_DARK,
    padding: '10px 20px',
  },
  bold: {
    fontWeight: 'bold',
  },
  searchInputSection: {
    marginLeft: '6px',
    marginRight: '0',
  },
  iconSize1: {
    width: 24,
    height: 'auto',
  },
  bottomSection: {
    padding: '30px',
  },
  iconSize2: {
    width: 22,
    height: 'auto',
  },
  rightButtons: {
    display: 'flex',
    gap: '8px',
  },
  textButtonAdd: {
    fontSize: '14px',
    marginLeft: '15px',
    color: COLORS.SOFT_GREEN,
  },
  tableWrapper: {
    height: 'calc(100vh - 350px)',
    width: '100%',
  },
  paginationSection: {
    display: 'flex',
    justifyContent: 'space-between',
    alignItems: 'center',
  },
}
