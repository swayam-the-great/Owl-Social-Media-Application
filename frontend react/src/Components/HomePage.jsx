import { Grid } from '@mui/material'
import React from 'react'
import Navigation from './Navigation/Navigation'
import HomeSection from './Home/MiddlePart/HomeSection'
import RightPart from './RightPart/RightPart'
import { useSelector } from 'react-redux'
import { Route, Routes } from 'react-router-dom'
import Profile from './Profile/Profile'
import TwitDetail from './Home/MiddlePart/TwitDetail'
import ExplorePage from './Explore/ExplorePage'

const HomePage = () => {
  const {auth,theme}=useSelector(store=>store);
  return (
    <Grid container className='px-4 lg:px-24 justify-between gap-6'xs={12}>

      <Grid item xs={0} lg={2.5} className='hidden lg:block w-full relative'>   
                <Navigation/>

            </Grid>
      <Grid item xs={12} lg={6} className={`px-4 lg:px-8 py-4 rounded-[32px] border ${theme.currentTheme==="dark"?"border-white/10 bg-[#000000]":"border-slate-200 bg-[#ffffff]"} backdrop-blur-xl shadow-[0_20px_60px_rgba(2,8,23,0.2)]`}>
          <Routes>
            <Route path='/' element={<HomeSection/>}></Route>
            <Route path='/home' element={<HomeSection/>}></Route>
            <Route path='/explore' element={<ExplorePage/>}></Route>
            {/* <Route path='/profile' element={<Profile/>}></Route> */}
            <Route path='/profile/:id' element={<Profile/>}></Route>
            <Route path='/twit/:id' element={<TwitDetail/>}></Route>
          </Routes>
            
        </Grid>
        <Grid item  xs={0} lg={3} className='hidden lg:block '>
            <RightPart/>
        </Grid>

    </Grid>
  )
}

export default HomePage