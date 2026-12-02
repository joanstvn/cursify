import { createTheme, alpha } from '@mui/material/styles'

const ink = '#20243A'
const brand = '#5746E8'

export const theme = createTheme({
  palette: {
    mode: 'light',
    primary: { main: brand, dark: '#4333CB', light: '#ECEAFF', contrastText: '#fff' },
    secondary: { main: '#0284C7', light: '#E0F2FE', dark: '#0369A1', contrastText: '#fff' },
    success: { main: '#25845D' },
    warning: { main: '#B87816' },
    background: { default: '#F7F8FC', paper: '#FFFFFF' },
    text: { primary: ink, secondary: '#6D7285' },
    divider: '#E8EAF2',
  },
  shape: { borderRadius: 10 },
  typography: {
    fontFamily: 'Roboto, "Helvetica Neue", Arial, sans-serif',
    h1: { fontWeight: 750, letterSpacing: '-.055em', lineHeight: 1.04 },
    h2: { fontWeight: 720, letterSpacing: '-.045em', lineHeight: 1.12 },
    h3: { fontWeight: 700, letterSpacing: '-.035em', lineHeight: 1.15 },
    h4: { fontWeight: 700, letterSpacing: '-.025em', lineHeight: 1.2 },
    h5: { fontWeight: 650, letterSpacing: '-.02em' },
    h6: { fontWeight: 650, letterSpacing: '-.01em' },
    button: { textTransform: 'none', fontWeight: 650, letterSpacing: 0 },
    overline: { fontWeight: 700, letterSpacing: '.12em', lineHeight: 1.5 },
  },
  components: {
    MuiCssBaseline: {
      styleOverrides: {
        html: { scrollBehavior: 'smooth' },
        body: { backgroundColor: '#F7F8FC' },
        '::selection': { backgroundColor: '#DCD8FF' },
        '*:focus-visible': { outline: '3px solid #9B92FF', outlineOffset: 2 },
      },
    },
    MuiButton: {
      defaultProps: { disableElevation: true },
      styleOverrides: {
        root: { borderRadius: 999, minHeight: 42, paddingInline: 17 },
        containedPrimary: { boxShadow: `0 6px 16px ${alpha(brand, .2)}` },
      },
    },
    MuiIconButton: {
      styleOverrides: {
        root: { borderRadius: 999, minWidth: 42, width: 'auto', height: 36, padding: '6px 10px' },
      },
    },
    MuiCard: {
      styleOverrides: {
        root: { borderRadius: 12, border: '1px solid #E9EAF2', boxShadow: '0 5px 20px rgba(32,36,58,.045)', backgroundImage: 'none' },
      },
    },
    MuiPaper: { styleOverrides: { root: { backgroundImage: 'none' } } },
    MuiOutlinedInput: {
      styleOverrides: { root: { borderRadius: 7, backgroundColor: '#fff' } },
    },
    MuiAccordion: {
      styleOverrides: { root: { border: '1px solid #E9EAF2', borderRadius: '10px !important', boxShadow: 'none', '&:before': { display: 'none' } } },
    },
    MuiChip: { styleOverrides: { root: { borderRadius: 6, fontWeight: 600 } } },
  },
})
