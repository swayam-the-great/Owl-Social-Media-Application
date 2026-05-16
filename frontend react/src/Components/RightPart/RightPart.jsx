import React, { useState } from "react";
import SearchIcon from "@mui/icons-material/Search";
import MoreHorizIcon from "@mui/icons-material/MoreHoriz";
import { Avatar, Button } from "@mui/material";
import Brightness4Icon from "@mui/icons-material/Brightness4";
import { useDispatch, useSelector } from "react-redux";
import { changeTheme } from "../../Store/Theme/Action";
import SubscriptionModel from "./SubscriptionModel";
import { searchUser } from "../../Store/Auth/Action";
import { useNavigate } from "react-router-dom";

const RightPart = () => {
  const { theme, auth } = useSelector((store) => store);
  const [search,setSearch]=useState("");
  const dispatch = useDispatch();
  const navigate=useNavigate();
  const [openSubscriptionModal, setOpenSubscriptionModal] = useState(false);
  const handleCloseSubscriptionMadal = () => setOpenSubscriptionModal(false);
  const handleOpenSubscriptionModal = () => setOpenSubscriptionModal(true);

  const handleChangeTheme = () => {
    dispatch(changeTheme(theme.currentTheme === "dark" ? "light" : "dark"));
  };
  const handleSearchUser = (event) => {
    setSearch(event.target.value)
    dispatch(searchUser(event.target.value));
  };
  const navigateToProfile=(id)=>{
navigate(`/profile/${id}`)
setSearch("")
  }
  return (
    <div className={theme.currentTheme === "dark" ? "py-5 sticky top-0 overflow-y-hidden text-[#d7e8ff]" : "py-5 sticky top-0 overflow-y-hidden text-slate-900"}>
      <div className="hideScrollbar overflow-y-scroll">
        <div className="relative flex items-center">
          <input
          value={search}
            onChange={handleSearchUser}
            type="text"
            placeholder="Search posts or people"
            className={`py-3 rounded-full outline-none w-full pl-12 border border-white/10 shadow-sm ${
              theme.currentTheme === "light" ? "bg-[#ffffff] text-slate-700" : "bg-[#0a0a0a] text-[#d7e8ff]"
            }`}
          />
          <span className="absolute top-0 left-0 pl-3 pt-3">
            <SearchIcon className="text-[#7fb5ff]" />
          </span>
         {search && <div className={` overflow-y-scroll hideScrollbar absolute z-50 top-14  border-gray-700 h-[40vh] w-full rounded-md ${
              theme.currentTheme === "light" ? "bg-[#ffffff]" : "bg-[#0a0a0a] border border-white/10" }`}>
            {auth.searchResult.map((item) => (
              <div onClick={()=>navigateToProfile(item.id)} className="flex items-center hover:bg-white/5 p-3 cursor-pointer">
                <Avatar alt={item.fullName} src={item.image} />
                <div className="ml-2">
                  <p>{item.fullName}</p>
                  <p className="text-sm text-gray-400">
                    @{item.fullName.split(" ").join("_").toLowerCase()}
                  </p>
                </div>
              </div>
            ))}
          </div>}
          <Brightness4Icon
            onClick={handleChangeTheme}
            className="ml-3 cursor-pointer"
          />
        </div>

        <section
          className={`my-5 ${
            theme.currentTheme === "dark" ? " bg-[#000000] p-5 rounded-[28px] border border-white/10" : "rounded-[28px] bg-white p-5 border border-slate-200"
          }`}
        >
          <h1 className={theme.currentTheme === "dark" ? "text-xl font-bold text-[#f4f8ff]" : "text-xl font-bold text-slate-900"}>Premium Profile</h1>
          <h1 className={theme.currentTheme === "dark" ? "font-medium my-2 text-[#9eb6d6]" : "font-medium my-2 text-slate-600"}>Subscribe to unlock new features</h1>
          <Button
            onClick={handleOpenSubscriptionModal}
            variant="contained"
            sx={{ padding: "10px", paddingX: "20px", borderRadius: "999px", textTransform: "none", fontWeight: 700, bgcolor: "#1d9bf0" }}
          >
            Upgrade
          </Button>
        </section>

        <section
          className={`mt-7 space-y-5 ${
            theme.currentTheme === "dark" ? " bg-[#000000] p-5 rounded-[28px] border border-white/10" : "rounded-[28px] bg-white p-5 border border-slate-200"
          }`}
        >
          <h1 className={theme.currentTheme === "dark" ? "font-bold text-xl py-1 text-[#f4f8ff]" : "font-bold text-xl py-1 text-slate-900"}>What’s happening</h1>

          <div>
            <p className={theme.currentTheme === "dark" ? "text-sm text-[#9eb6d6]" : "text-sm text-slate-500"}>FIFA Women's World Cup · LIVE </p>
            <p className={theme.currentTheme === "dark" ? "font-bold text-[#f4f8ff]" : "font-bold text-slate-900"}>Philippines vs Switzerland</p>
          </div>

          <div className="flex justify-between w-full">
            <div>
              <p className={theme.currentTheme === "dark" ? "text-[#9eb6d6]" : "text-slate-500"}>Entertainment · Trending</p>
              <p className={theme.currentTheme === "dark" ? "font-bold text-[#f4f8ff]" : "font-bold text-slate-900"}>#TheMarvels</p>
              <p className={theme.currentTheme === "dark" ? "text-[#7fb5ff]" : "text-[#1d4ed8]"}>34.3K Posts</p>
            </div>

            <MoreHorizIcon className="text-[#7fb5ff]" />
          </div>
          <div className="flex justify-between w-full">
            <div>
              <p className={theme.currentTheme === "dark" ? "text-[#9eb6d6]" : "text-slate-500"}>Entertainment · Trending</p>
              <p className={theme.currentTheme === "dark" ? "font-bold text-[#f4f8ff]" : "font-bold text-slate-900"}>#TheMarvels</p>
              <p className={theme.currentTheme === "dark" ? "text-[#7fb5ff]" : "text-[#1d4ed8]"}>34.3K Posts</p>
            </div>

            <MoreHorizIcon className="text-[#7fb5ff]" />
          </div>

          <div className="flex justify-between w-full">
            <div>
              <p className={theme.currentTheme === "dark" ? "text-[#9eb6d6]" : "text-slate-500"}>Entertainment · Trending</p>
              <p className={theme.currentTheme === "dark" ? "font-bold text-[#f4f8ff]" : "font-bold text-slate-900"}>#TheMarvels</p>
              <p className={theme.currentTheme === "dark" ? "text-[#7fb5ff]" : "text-[#1d4ed8]"}>34.3K Posts</p>
            </div>

            <MoreHorizIcon className="text-[#7fb5ff]" />
          </div>
        </section>
      </div>
      <SubscriptionModel
        open={openSubscriptionModal}
        handleClose={handleCloseSubscriptionMadal}
      />
    </div>
  );
};

export default RightPart;
