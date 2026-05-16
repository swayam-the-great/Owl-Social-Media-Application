import React, { useState } from "react";
import MoreHorizIcon from "@mui/icons-material/MoreHoriz";
import { Avatar, Button, Menu, MenuItem } from "@mui/material";
import ChatBubbleOutlineIcon from "@mui/icons-material/ChatBubbleOutline";
import FavoriteBorderIcon from "@mui/icons-material/FavoriteBorder";
import RepeatIcon from "@mui/icons-material/Repeat";
import FileUploadIcon from "@mui/icons-material/FileUpload";
import BarChartIcon from "@mui/icons-material/BarChart";
import { useDispatch, useSelector } from "react-redux";
import { createRetweet, deleteTweet, likeTweet } from "../../../../Store/Tweet/Action";
import FavoriteIcon from "@mui/icons-material/Favorite";
import { useLocation, useNavigate } from "react-router-dom";
import ReplyModal from "./ReplyModal";

const TwitCard = ({ twit }) => {
  const dispatch = useDispatch();
  const { auth, theme } = useSelector((store) => store);
  const [isLiked, setIsLiked] = useState(twit.liked);
  const [likes, setLikes] = useState(twit.totalLikes);
  const [isRetwit, setIsRetwit] = useState(
    twit.retwitUsersId.includes(auth.user.id)
  );
  const [retwit, setRetwit] = useState(twit.totalRetweets);
  const [openReplyModel, setOpenReplyModel] = useState();
  const location = useLocation();
  const navigate = useNavigate();
  const [anchorEl, setAnchorEl] = React.useState(null);
  const openDeleteMenu = Boolean(anchorEl);
  const handleOpenDeleteMenu = (event) => {
    setAnchorEl(event.currentTarget);
  };
  const handleCloseDeleteMenu = () => {
    setAnchorEl(null);
  };

  const handleLikeTweet = (num) => {
    dispatch(likeTweet(twit.id));
    setIsLiked(!isLiked);
    setLikes(likes + num);
  };
  const handleCreateRetweet = () => {
    dispatch(createRetweet(twit.id));
    setRetwit(isRetwit ? retwit - 1 : retwit + 1);
    setIsRetwit(!retwit);
  };
  const handleCloseReplyModel = () => setOpenReplyModel(false);

  const handleOpenReplyModel = () => setOpenReplyModel(true);
  const handleNavigateToTwitDetial = () => navigate(`/twit/${twit.id}`);

  const handleDeleteTwit = () => {
    dispatch(deleteTweet(twit.id))
    handleCloseDeleteMenu();
  };
 
  return (
    <div className={`rounded-[24px] border p-5 shadow-[0_16px_40px_rgba(0,0,0,0.25)] ${theme.currentTheme === "dark" ? "border-white/10 bg-[#0a0a0a]" : "border-slate-200 bg-white"}`}>
      {auth.user?.id !== twit.user.id &&
        location.pathname === `/profile/${auth.user?.id}` && (
          <div className={theme.currentTheme === "dark" ? "flex items-center font-semibold text-[#9eb6d6] py-2" : "flex items-center font-semibold text-slate-500 py-2"}>
            <RepeatIcon className={theme.currentTheme === "dark" ? "text-[#7fb5ff]" : "text-[#1d4ed8]"} />
            <p className="ml-3">You reposted this</p>
          </div>
        )}
      <div className="flex space-x-5 ">
        <Avatar
          onClick={() => navigate(`/profile/${twit.user.id}`)}
          alt="Avatar"
          src={twit.user.image}
          className="cursor-pointer"
        />
        <div className="w-full">
          <div className="flex justify-between items-center ">
            <div
              onClick={() => navigate(`/profile/${twit.user.id}`)}
              className="flex cursor-pointer items-center space-x-2"
            >
              <span className={theme.currentTheme === "dark" ? "font-semibold text-[#f4f8ff]" : "font-semibold text-slate-900"}>{twit.user.fullName}</span>
              <span className={theme.currentTheme === "dark" ? "text-[#9eb6d6]" : "text-slate-500"}>
                @{twit.user.fullName.toLowerCase().split(" ").join("_")} · 2m
              </span>
              {twit.user.verified && (
                <img
                  className="ml-2 w-5 h-5"
                  src="https://abs.twimg.com/responsive-web/client-web/verification-card-v2@3x.8ebee01a.png"
                  alt=""
                />
              )}
            </div>
            <div>
              <Button onClick={handleOpenDeleteMenu}>
                 <MoreHorizIcon
                id="basic-button"
                aria-controls={openDeleteMenu ? "basic-menu" : undefined}
                aria-haspopup="true"
                aria-expanded={openDeleteMenu ? "true" : undefined}
               
              />
              </Button>
             
              <Menu
                id="basic-menu"
                anchorEl={anchorEl}
                open={openDeleteMenu}
                onClose={handleCloseDeleteMenu}
                MenuListProps={{
                  "aria-labelledby": "basic-button",
                }}
              >
               {twit.user.id ===auth.user.id &&  <MenuItem onClick={handleDeleteTwit}>Delete</MenuItem>}
                <MenuItem onClick={()=>navigate(`/twit/${twit.id}`)}>Details</MenuItem>
              </Menu>
            </div>
          </div>

          <div className="mt-2 ">
            <div
              className="cursor-pointer"
              onClick={handleNavigateToTwitDetial}
            >
              <p className={theme.currentTheme === "dark" ? "mb-2 p-0 text-[#d7e8ff]" : "mb-2 p-0 text-slate-800"}>{twit.content}</p>
             { twit.image && <img
                className={`w-[28rem] p-5 rounded-2xl ${theme.currentTheme === "dark" ? "border border-white/10" : "border border-slate-200"}`}
                src={twit.image}
                alt=""
              />}
             {twit.video &&  <div className={`flex flex-col items-center w-full rounded-2xl ${theme.currentTheme === "dark" ? "border border-white/10" : "border border-slate-200"}`}>
<video className="max-h-[40rem] p-5"  controls src={twit.video}/>
              </div>}
              
            </div>

            <div className="py-5 flex flex-wrap justify-between items-center">
              <div className={theme.currentTheme === "dark" ? "space-x-3 flex items-center text-[#9eb6d6]" : "space-x-3 flex items-center text-slate-500"}>
                <ChatBubbleOutlineIcon
                  className="cursor-pointer"
                  onClick={handleOpenReplyModel}
                />
                {twit.totalReplies > 0 && <p>{twit.totalReplies}</p>}
              </div>
              <div
                className={`${
                  isRetwit ? "text-pink-600" : "text-gray-600"
                } space-x-3 flex items-center`}
              >
                <RepeatIcon
                  className={` cursor-pointer`}
                  onClick={handleCreateRetweet}
                />
                {retwit > 0 && <p>{retwit}</p>}
              </div>
              <div
                className={`${
                  isLiked ? "text-pink-600" : "text-gray-600"
                } space-x-3 flex items-center `}
              >
                {isLiked ? (
                  <FavoriteIcon onClick={() => handleLikeTweet(-1)} />
                ) : (
                  <FavoriteBorderIcon onClick={() => handleLikeTweet(1)} />
                )}
                {likes > 0 && <p>{likes}</p>}
              </div>
              <div className={theme.currentTheme === "dark" ? "space-x-3 flex items-center text-[#9eb6d6]" : "space-x-3 flex items-center text-slate-500"}>
                <BarChartIcon />
                <p>24,599</p>
              </div>
              <div className={theme.currentTheme === "dark" ? "flex items-center text-[#9eb6d6]" : "flex items-center text-slate-500"}>
                <FileUploadIcon />
              </div>
            </div>
          </div>
        </div>
      </div>
      <ReplyModal
        twitData={twit}
        open={openReplyModel}
        handleClose={handleCloseReplyModel}
      />
    </div>
  );
};

export default TwitCard;
