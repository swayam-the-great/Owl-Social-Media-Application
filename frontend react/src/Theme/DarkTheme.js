import { createTheme } from "@mui/material/styles";


const darkTheme = createTheme({
  palette: {
    mode: 'dark',
    primary: {
      main: '#7fb5ff',
    },
    secondary: {
      
      main: '#274c77',
    },
    background:{
      main: '#000000',
      default:'#000000',
      paper: '#0a0a0a' 
    }
  },
});

export default darkTheme;
