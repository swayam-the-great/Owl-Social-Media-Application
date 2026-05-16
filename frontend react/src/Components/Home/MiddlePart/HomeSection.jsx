import { Avatar, Button, CircularProgress, IconButton } from "@mui/material";
import React, { useEffect, useState } from "react";
import TwitCard from "./TwitCard/TwitCard";
import ImageIcon from "@mui/icons-material/Image";
import FmdGoodIcon from "@mui/icons-material/FmdGood";
import TagFacesIcon from "@mui/icons-material/TagFaces";
import { useFormik } from "formik";
import * as Yup from "yup";
import { useDispatch, useSelector } from "react-redux";
import { createTweet, getAllTweets } from "../../../Store/Tweet/Action";
import { uploadToCloudinary } from "../../../Utils/UploadToCloudinary";
import BackdropComponent from "../../Backdrop/Backdrop";
import SlideshowIcon from '@mui/icons-material/Slideshow';
import EmojiPicker from "emoji-picker-react";
import CloseIcon from "@mui/icons-material/Close";
// import ImageIcon from '@mui/icons-material/Image';

const validationSchema = Yup.object().shape({
  content: Yup.string().required("Post text is required"),
});

const HomeSection = () => {
  const [uploadingImage, setUploadingImage] = useState(false);
  const [selectedImage, setSelectedImage] = useState("");
  const [selectedVideo,setSelectedVideo]=useState("");
  const dispatch = useDispatch();
  const {twit,auth,theme}=useSelector(store=>store);

  const [openEmoji,setOpenEmoji]=useState(false);
  const handleOpenEmoji=()=>setOpenEmoji(!openEmoji)
  const handleCloseEmoji=()=>setOpenEmoji(false);

  const handleCancelDraft = () => {
    formik.resetForm();
    setSelectedImage("");
    setSelectedVideo("");
    handleCloseEmoji();
  };

  const handleSubmit = (values,actions) => {
    dispatch(createTweet(values))
    actions.resetForm();
    setSelectedImage("")
    setSelectedVideo("")
    handleCloseEmoji()
  };


  const formik = useFormik({
    initialValues: {
      content: "",
      image: "",
      video:""
    },
    validationSchema,
    onSubmit: handleSubmit,
  });
  const handleSelectImage = async (event) => {
    setUploadingImage(true);
    try {
      const imgUrl = await uploadToCloudinary(event.target.files[0], "image");
      formik.setFieldValue("image", imgUrl);
      setSelectedImage(imgUrl);
    } catch (err) {
      console.error("Image upload failed", err);
    } finally {
      setUploadingImage(false);
    }
  };

  const handleSelectVideo = async (event) => {
    setUploadingImage(true);
    try {
      const videoUrl = await uploadToCloudinary(event.target.files[0], "video");
      formik.setFieldValue("video", videoUrl);
      setSelectedVideo(videoUrl);
    } catch (err) {
      console.error("Video upload failed", err);
    } finally {
      setUploadingImage(false);
    }

    // console.log()
  };

  useEffect(()=>{
    dispatch(getAllTweets())
  },[dispatch])

  const handleEmojiClick=(value)=>{
    const {emoji}=value;
    formik.setFieldValue("content",formik.values.content+emoji)
  }

  
  return (
    <div className={theme.currentTheme === "dark" ? "space-y-5 text-[#d7e8ff]" : "space-y-5 text-slate-900"}>
      <section>
        <h1 className={theme.currentTheme === "dark" ? "py-5 text-2xl font-bold tracking-tight text-[#f4f8ff]" : "py-5 text-2xl font-bold tracking-tight text-slate-900"}>Home</h1>
      </section>
      <section className={`relative overflow-visible pb-10 rounded-[28px] border ${theme.currentTheme==="dark"?"border-white/10 bg-[#0a0a0a] p-8 mb-10":"border-slate-200 bg-[#ffffff] p-8 mb-10"}`}>
        {uploadingImage && (
          <div className="absolute inset-0 z-30 flex items-center justify-center bg-black/40 backdrop-blur-sm">
            <div className="flex flex-col items-center gap-3 rounded-3xl border border-white/15 bg-[#0a0a0a]/90 px-8 py-6 text-white shadow-2xl">
              <CircularProgress color="inherit" size={34} />
              <p className="text-sm font-medium tracking-wide text-white/90">Uploading media...</p>
            </div>
          </div>
        )}
        <div className="flex space-x-5 ">
          <Avatar
            alt="Avatar"
            src={auth.user?.image}
          />
          <div className="w-full">
            <form onSubmit={formik.handleSubmit}>
              <div >
                <input
                  type="text"
                  name="content"
                  placeholder="Share a new post..."
                  className={`border-none outline-none text-xl bg-transparent w-full ${theme.currentTheme==="dark"?"text-[#f4f8ff] placeholder:text-[#7f9fbf]":"text-slate-900 placeholder:text-slate-400"}`}
                  {...formik.getFieldProps("content")}
                />
                {formik.errors.content && formik.touched.content && (
                  <div className="text-red-500">{formik.errors.content}</div>
                )}
              </div>

              {(selectedImage || selectedVideo) && (
                <div className="relative mt-4 w-full overflow-hidden rounded-3xl border border-white/10 bg-black/20">
                  <IconButton
                    onClick={() => {
                      setSelectedImage("");
                      setSelectedVideo("");
                      formik.setFieldValue("image", "");
                      formik.setFieldValue("video", "");
                    }}
                    className="!absolute right-3 top-3 z-20"
                    size="small"
                    sx={{
                      bgcolor: theme.currentTheme === "dark" ? "rgba(15,23,42,0.85)" : "rgba(255,255,255,0.9)",
                      color: theme.currentTheme === "dark" ? "#f4f8ff" : "#0f172a",
                      border: "1px solid rgba(255,255,255,0.12)",
                      "&:hover": {
                        bgcolor: theme.currentTheme === "dark" ? "rgba(30,41,59,0.95)" : "rgba(241,245,249,0.95)",
                      },
                    }}
                  >
                    <CloseIcon fontSize="small" />
                  </IconButton>
                  {selectedImage && <img className="max-h-[28rem] w-full object-cover" src={selectedImage} alt="Selected post media" />}

                  {selectedVideo && <video className="w-full max-h-[28rem] object-cover" autoPlay controls src={selectedVideo} />}
                </div>
              )}

              <div className="flex justify-between items-center mt-5">
                <div className="flex space-x-5 items-center">
                  <label className="flex items-center space-x-2  rounded-md cursor-pointer">
                    <ImageIcon className="text-[#1d9bf0]" />
                    <input
                      type="file"
                      name="imageFile"
                      className="hidden"
                      onChange={handleSelectImage}
                    />
                  </label>

                  <label className="flex items-center space-x-2  rounded-md cursor-pointer">
                    <SlideshowIcon className="text-[#1d9bf0]" />
                    <input
                      type="file"
                      name="videoFile"
                      className="hidden"
                      onChange={handleSelectVideo}
                    />
                  </label>

                  <FmdGoodIcon className="text-[#1d9bf0]" />
                  <div className="relative overflow-visible">
                    <TagFacesIcon onClick={handleOpenEmoji} className="text-[#1d9bf0] cursor-pointer" />
                    {openEmoji && <div className="absolute left-0 top-full z-50 mt-3 overflow-visible rounded-2xl shadow-2xl">
                     <EmojiPicker 
                     theme={theme.currentTheme === "dark" ? "dark" : "light"}
                     onEmojiClick={handleEmojiClick}
                     lazyLoadEmojis={true}
                     />

                    </div>}
                  </div>
                 
                  
                </div>

                <div className="flex items-center gap-3">
                  <Button
                    onClick={handleCancelDraft}
                    variant="text"
                    sx={{
                      borderRadius: "999px",
                      color: theme.currentTheme === "dark" ? "#9fb6df" : "#475569",
                      textTransform: "none",
                      fontWeight: 700,
                    }}
                  >
                    Cancel
                  </Button>
                  <Button
                    type="submit"
                    variant="contained"
                    disabled={uploadingImage}
                    sx={{
                      bgcolor: theme.currentTheme === "dark" ? "#0f3d8a" : "linear-gradient(135deg, #1d9bf0 0%, #f59e0b 100%)",
                      borderRadius: "999px",
                      paddingY: "8px",
                      paddingX: "20px",
                      color: "white",
                      textTransform: "none",
                      fontWeight: 700,
                    }}
                  >
                    Post
                  </Button>
                </div>
              </div>
            </form>
          </div>
        </div>
      </section>

      {/* twit section */}
      <section className={`${theme.currentTheme==="dark"?"pt-14":""} space-y-5`}>
        {twit.twits?.map((item) => (
          <TwitCard twit={item} />
        ))}
      </section>

      <section>
        <BackdropComponent open={uploadingImage}/>
      </section>
    </div>
  );
};

export default HomeSection;
