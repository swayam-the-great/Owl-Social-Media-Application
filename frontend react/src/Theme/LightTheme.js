import { createTheme } from '@mui/material/styles';

const lightTheme = createTheme({
  palette: {
    mode: 'light',
    primary: {
      main: '#1d4ed8',
    },
    secondary: {
      main: '#f59e0b',
    },
    background:{
        default: '#fbfbfb',
        paper: '#ffffff' 
      },
    
  },
});

export default lightTheme;
