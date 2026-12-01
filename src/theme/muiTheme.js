import { createTheme } from '@mui/material/styles';

export const muiTheme = createTheme({
  palette: {
    mode: 'dark',
    primary: { main: '#ff813e', contrastText: '#160b10' },
    secondary: { main: '#c7a3ff' },
    background: { default: '#1c102b', paper: '#211b2c' },
    text: { primary: '#fff4eb', secondary: '#d8c8e1' },
    success: { main: '#8de2a8' }, error: { main: '#ff8e9f' }
  },
  typography: { fontFamily: 'Arial, Helvetica, sans-serif', button: { textTransform: 'none', fontWeight: 700 } },
  shape: { borderRadius: 12 },
  components: { MuiButton: { defaultProps: { disableElevation: true } }, MuiPaper: { styleOverrides: { root: { backgroundImage: 'none' } } } }
});
