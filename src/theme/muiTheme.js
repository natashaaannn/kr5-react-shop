import { createTheme } from '@mui/material/styles';

export const muiTheme = createTheme({
  palette: {
    mode: 'light',
    background: { default: '#faf7fc', paper: '#ffffff' },
    text: { primary: '#24152f' },
    primary: {
      main: '#24152f'
    },
    secondary: {
      main: '#ffad42'
    },
    success: {
      main: '#15803d'
    },
    warning: {
      main: '#d97706'
    },
    error: {
      main: '#b91c1c'
    }
  },
  shape: {
    borderRadius: 10
  },
  typography: {
    fontFamily: 'system-ui, -apple-system, "Segoe UI", Arial, sans-serif'
  }
});
