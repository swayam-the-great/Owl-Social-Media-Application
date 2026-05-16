import { Route, Routes } from 'react-router-dom';
import './App.css';
import Authentication from './Components/Authentication/Authentication';
import HomePage from './Components/HomePage';
import { useDispatch, useSelector } from 'react-redux';
import { useEffect } from 'react';
import { getUserProfile } from './Store/Auth/Action';

import darkTheme from './Theme/DarkTheme';
import lightTheme from './Theme/LightTheme';
import { Box, CssBaseline } from '@mui/material';
import { ThemeProvider } from '@mui/material/styles';
import VerifiedSuccess from './Components/VerifiedSuccess/VerifiedSuccess';

function App() {
  const dispatch=useDispatch();
  const {auth}=useSelector(store=>store);
  const jwt = localStorage.getItem("jwt")
  const {theme}=useSelector(store=>store);
  const currentTheme = theme.currentTheme || localStorage.getItem("theme") || 'light';

  useEffect(()=>{
    if(jwt){
      dispatch(getUserProfile(jwt))
    }
  
  },[auth.jwt,jwt])

  return (
    <ThemeProvider theme={currentTheme==="dark"? darkTheme:lightTheme}>
      <CssBaseline />
      <Box sx={{ minHeight: '100vh', bgcolor: currentTheme === 'dark' ? '#000000' : '#fbfbfb', color: currentTheme === 'dark' ? '#d7e8ff' : '#0f172a' }}>
        {/* <Button variant='content' color='success'>Check Theme</Button> */}
          <Routes>
        <Route path='/*' element={ auth.user?.fullName? <HomePage/>:<Authentication/>}></Route>
        <Route path='/signin' element={<Authentication/>}></Route>
        <Route path='/signup' element={<Authentication/>}></Route>
        <Route path='/verified' element={<VerifiedSuccess/>}></Route>
        {/* <Route path='/profile' element={<HomePage/>}></Route> */}
      </Routes>
      </Box>
    
      
    </ThemeProvider>
  );
}

export default App;
