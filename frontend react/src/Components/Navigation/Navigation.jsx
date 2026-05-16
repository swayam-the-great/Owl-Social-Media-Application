import React from "react";
import { navigationMenu } from "../../Utils/NavigationMenu";
import { Avatar, Button, Menu, MenuItem } from "@mui/material";
import MoreHorizIcon from '@mui/icons-material/MoreHoriz';
import { useDispatch, useSelector } from "react-redux";
import { logout } from "../../Store/Auth/Action";
import { useNavigate } from "react-router-dom";

const Navigation = () => {
  const {auth, theme}=useSelector(store=>store);
  const [anchorEl, setAnchorEl] = React.useState(null);
  const openLogoutMenu = Boolean(anchorEl);
  const dispatch=useDispatch();
  const navigate=useNavigate();

  const handleOpenLogoutMenu = (event) => {
    setAnchorEl(event.currentTarget);
  };
  const handleClose = () => {
    setAnchorEl(null);
  };

  const handleLogout=()=>{
    dispatch(logout())
    handleClose()
  }
  return (
    <div className="h-screen sticky top-0 py-4 pr-4">
      <div className={`rounded-[28px] border backdrop-blur-xl px-4 py-5 shadow-[0_20px_60px_rgba(0,0,0,0.45)] ${theme.currentTheme === "dark" ? "border-white/10 bg-[#0a0a0a]" : "border-slate-200 bg-white"}`}>
        <div className="py-4">
          <img
            className="w-10 rounded-2xl ring-2 ring-[#7fb5ff]/40"
            src="https://cdn.pixabay.com/photo/2021/11/11/09/53/abstract-6786030_1280.png"
            alt=""
          />
        </div>
        <div className="space-y-3">
          {navigationMenu.map((item) => (
            <div onClick={()=> item.title==="Profile"?navigate(`/profile/${auth.user?.id}`): navigate(`/${item.title.toLowerCase()}`)} className={`cursor-pointer flex space-x-3 items-center rounded-2xl px-4 py-3 transition duration-200 ${theme.currentTheme === "dark" ? "text-[#d7e8ff] hover:bg-white/5 hover:text-white" : "text-slate-700 hover:bg-slate-100 hover:text-slate-950"}`}>
              <span className={theme.currentTheme === "dark" ? "text-[#7fb5ff]" : "text-[#1d4ed8]"}>{item.icon}</span>
              <p className="text-[1.05rem] font-medium">{item.title}</p>
            </div>
          ))}
        </div>
        <div className="py-10">
          <Button
            sx={{
              width: "100%",
              borderRadius: "999px",
              py: "15px",
              bgcolor: "#0f3d8a",
              boxShadow: "0 18px 40px rgba(29,155,240,0.3)",
              textTransform: "none",
              fontWeight: 700,
            }}
            variant="contained"
            size="large"
          >
            Post
          </Button>
        </div>
      </div>

    <div className={`mt-4 flex items-center justify-between rounded-[28px] border backdrop-blur-xl px-4 py-4 shadow-[0_20px_60px_rgba(0,0,0,0.35)] ${theme.currentTheme === "dark" ? "border-white/10 bg-[#0a0a0a]" : "border-slate-200 bg-white"}`}>
     <div className="flex items-center space-x-3">
        <Avatar
          alt="Remy Sharp"
          src="https://cdn.pixabay.com/photo/2020/07/01/12/58/icon-5359553_960_720.png"
        />

        <div>
          <p className={theme.currentTheme === "dark" ? "font-bold text-[#f4f8ff]" : "font-bold text-slate-900"}>{auth.user?.fullName}</p>
          <p className={theme.currentTheme === "dark" ? "opacity-70 text-[#9eb6d6]" : "opacity-70 text-slate-500"}>@{auth.user?.fullName.split(" ")[0]}</p>
        </div>
      </div>
      <Button
        id="basic-button"
        aria-controls={openLogoutMenu ? 'basic-menu' : undefined}
        aria-haspopup="true"
        aria-expanded={openLogoutMenu ? 'true' : undefined}
        onClick={handleOpenLogoutMenu}
      >
            <MoreHorizIcon className={theme.currentTheme === "dark" ? "text-[#9fc8ff]" : "text-slate-600"}/>
      </Button>
      <Menu
        id="basic-menu"
        anchorEl={anchorEl}
        open={openLogoutMenu}
        onClose={handleClose}
        MenuListProps={{
          'aria-labelledby': 'basic-button',
        }}
      >
        <MenuItem onClick={handleLogout}>Logout</MenuItem>
      </Menu>
    
     </div>
    </div>
  );
};

export default Navigation;
