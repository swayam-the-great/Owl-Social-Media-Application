import {
  Box,
  Button,
  Divider,

  Modal,
} from "@mui/material";
import SignupForm from "./SignupForm";
import SigninForm from "./SigninForm";
import { useLocation, useNavigate } from "react-router-dom";
import { useEffect } from "react";
import { useSelector } from "react-redux";

const style = {
  position: "absolute",
  top: "50%",
  left: "50%",
  transform: "translate(-50%, -50%)",
  width: "min(92vw, 560px)",
  bgcolor: "background.paper",
  boxShadow: 24,
  p: 4,
  borderRadius: 5,
  outline: "none",
};

const AuthModel = ({handleClose,isOpen}) => {
  
  const location=useLocation()
  const navigate=useNavigate();
  const {auth, theme}=useSelector(store=>store);
  

  
  const handleNavigate=()=>{
    const path=location.pathname==="/signup"?"/signin":"/signup"
navigate(path)


  }



  useEffect(()=>{
    if(auth.user?.fullName){
      handleClose()
    }
  },[auth.user, handleClose])
  
  return (
    <div>
      <Modal
        open={isOpen}
        onClose={handleClose}
        aria-labelledby="modal-modal-title"
        aria-describedby="modal-modal-description"
      >
        <Box sx={{...style, bgcolor: theme.currentTheme==="dark"?"#0a0a0a":"background.paper", color: theme.currentTheme==="dark"?"#d7e8ff":undefined}}>
          <div className="mb-6 flex items-center justify-between">
            <div>
              <p className="text-xs uppercase tracking-[0.35em] text-[#1d9bf0]">owl</p>
              <h1 className={"mt-2 text-3xl font-black " + (theme.currentTheme==="dark"?"text-[#f4f8ff]":"text-slate-900") }>
                {location.pathname === "/signin" ? "Welcome back" : "Join Owl"}
              </h1>
            </div>
            <div className={theme.currentTheme === "dark" ? "rounded-2xl border border-white/10 bg-white/5 px-4 py-3 text-2xl font-black text-[#1d9bf0]" : "rounded-2xl border border-slate-200 bg-slate-50 px-4 py-3 text-2xl font-black text-[#1d9bf0]"}>
              o
            </div>
          </div>

          <Divider sx={{ borderColor: theme.currentTheme === "dark" ? "rgba(255,255,255,0.1)" : "rgba(15,23,42,0.08)" }} />
          {/* <form onSubmit={formik.handleSubmit}>
        <Grid container spacing={2}>
          <Grid item xs={12}>
            <TextField
              name="fullName"
              label="Full Name"
              fullWidth
              variant="outlined"
              size="large"
              value={formik.values.fullName}
              onChange={formik.handleChange}
              onBlur={formik.handleBlur}
              error={formik.touched.fullName && Boolean(formik.errors.fullName)}
              helperText={formik.touched.fullName && formik.errors.fullName}
            />
          </Grid>
          <Grid item xs={12}>
            <TextField
              className='w-full'
              name="email"
              label="Email"
              fullWidth
              variant="outlined"
              size="large"
              value={formik.values.email}
              onChange={formik.handleChange}
              onBlur={formik.handleBlur}
              error={formik.touched.email && Boolean(formik.errors.email)}
              helperText={formik.touched.email && formik.errors.email}
            />
          </Grid>
          <Grid item xs={12}>
            <TextField
            
              name="password"
              label="Password"
              fullWidth
              variant="outlined"
              size="large"
              type="password"
              value={formik.values.password}
              onChange={formik.handleChange}
              onBlur={formik.handleBlur}
              error={formik.touched.password && Boolean(formik.errors.password)}
              helperText={formik.touched.password && formik.errors.password}
            />
          </Grid>
          <Grid item xs={4}>
            <InputLabel>Date</InputLabel>
            <Select
              name="day"
              value={formik.values.dateOfBirth.day}
              onChange={handleDateChange('day')}
              onBlur={formik.handleBlur}
              error={formik.touched.dateOfBirth && Boolean(formik.errors.dateOfBirth)}
              className='w-full'
            //   sx={{width:"120px"}}
            >
              {days.map((day) => (
                <MenuItem key={day} value={day}>
                  {day}
                </MenuItem>
              ))}
            </Select>
          </Grid>
          <Grid item xs={4}>
            <InputLabel>Month</InputLabel>
            <Select
            
              name="month"
              value={formik.values.dateOfBirth.month}
              onChange={handleDateChange('month')}
              onBlur={formik.handleBlur}
              error={formik.touched.dateOfBirth && Boolean(formik.errors.dateOfBirth)}
              className='w-full'
            >
              {months.map((month) => (
                <MenuItem key={month.value} value={month.value}>
                  {month.label}
                </MenuItem>
              ))}
            </Select>
          </Grid>
          <Grid item xs={4}>
            <InputLabel>Year</InputLabel>
            <Select
              name="year"
              value={formik.values.dateOfBirth.year}
              onChange={handleDateChange('year')}
              onBlur={formik.handleBlur}
              error={formik.touched.dateOfBirth && Boolean(formik.errors.dateOfBirth)}
              className='w-full'
            >
              {years.map((year) => (
                <MenuItem key={year} value={year}>
                  {year}
                </MenuItem>
              ))}
            </Select>
          </Grid>
          <Grid item xs={12}>
            {formik.touched.dateOfBirth && formik.errors.dateOfBirth && (
              <div className="text-red-500">{formik.errors.dateOfBirth}</div>
            )}
          </Grid>
          <Grid className='mt-20' item xs={12}>
         

            <Button
            type="submit" 
            
            sx={{
              width: "100%",
              borderRadius: "29px",
              py: "15px",
              bgcolor: "#1d9bf0",
            }}
            variant="contained"
            size="large"
         
          >
            Signup
          </Button>
          </Grid>
        </Grid>
      </form>
     */}

        <div className="mt-6">
          {location.pathname==="/signup"? <SignupForm/>:<SigninForm />}
        </div>
        
        <h1 className={"text-center py-5 font-semibold text-lg " + (theme.currentTheme==="dark"?"text-[#9fb6df]":"text-gray-500") }>{location.pathname==="/signin"?"Already have account?":"Need an account?"}</h1>
          
          <Button 
          onClick={handleNavigate}
          variant="outlined" 
          sx={{
              width: "100%",
              borderRadius: "999px",
              py: "15px",
              borderColor: theme.currentTheme === "dark" ? "rgba(255,255,255,0.16)" : "rgba(15,23,42,0.12)",
              color: theme.currentTheme === "dark" ? "#f4f8ff" : "#0f172a",
              fontWeight: 800,
            }}>{location.pathname==="/signin"?"Create account":"Sign in"}</Button>
        </Box>
      </Modal>
    </div>
  );
};

export default AuthModel;
