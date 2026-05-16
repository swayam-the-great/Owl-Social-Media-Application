import {
  Avatar,
  Box,
  Button,
  IconButton,
  Modal,
  TextField,
} from "@mui/material";
import React, { useEffect, useState } from "react";
import CloseIcon from "@mui/icons-material/Close";
import { useFormik } from "formik";
import { uploadToCloudinary } from "../../Utils/UploadToCloudinary";
import BackdropComponent from "../Backdrop/Backdrop";
import { useDispatch, useSelector } from "react-redux";
import { updateUserProfile } from "../../Store/Auth/Action";
import "./ProfileModel.css"

const style = {
  position: "absolute",
  top: "50%",
  left: "50%",
  transform: "translate(-50%, -50%)",
  width: 600,
  //   height: "90vh",
  bgcolor: "background.paper",
  boxShadow: 24,
  p: 2,
  borderRadius: 3,
  outline: "none",
  overflow: "scroll-y",
};

const ProfileModel = ({ handleClose,open }) => {
    const [uploading,setUploading]=useState(false);
    const dispatch=useDispatch();
  const {auth,theme}=useSelector(store=>store);

  const handleSubmit = (values) => {
    dispatch(updateUserProfile(values))
    console.log(values);
    handleClose()
  };
  const formik = useFormik({
    initialValues: {
      fullName: "",
      website: "",
      location: "",
      bio: "",
      backgroundImage:"",
      image:""
    },
    onSubmit: handleSubmit,
  });

  useEffect(()=>{

    formik.setValues({
      fullName: auth.user.fullName || "",
      website: auth.user.website || "",
      location: auth.user.location || "",
      bio: auth.user.bio || "",
      backgroundImage: auth.user.backgroundImage || "",
      image: auth.user.image || "",
    });

  },[auth.user])

  const handleImageChange=async(event)=>{
    setUploading(true)
    const {name}=event.target;
    const file = event.target.files[0];
    const url=await uploadToCloudinary(file,"image");
    formik.setFieldValue(name,url);
    setUploading(false);

  }

  return (
    <div>
      <Modal
        open={open}
        onClose={handleClose}
        aria-labelledby="modal-modal-title"
        aria-describedby="modal-modal-description"
      >
        <Box sx={{
          ...style,
          width: { xs: '95vw', sm: 700 },
          maxHeight: '90vh',
          p: 0,
          overflow: 'hidden',
          border: theme.currentTheme === 'dark' ? '1px solid rgba(255,255,255,0.08)' : '1px solid rgba(226,232,240,0.9)',
          background: theme.currentTheme === 'dark' ? '#0a0a0a' : '#ffffff',
          color: theme.currentTheme === 'dark' ? '#f4f8ff' : '#0f172a',
          boxShadow: '0 30px 80px rgba(0,0,0,0.35)',
        }}>
          <form onSubmit={formik.handleSubmit}>
            <div className={`flex items-center justify-between px-5 py-4 border-b ${theme.currentTheme === 'dark' ? 'border-white/10 bg-[#111111]' : 'border-slate-200 bg-slate-50'}`}>
              <div className="flex items-center space-x-3">
                <IconButton onClick={handleClose} aria-label="delete" sx={{ color: theme.currentTheme === 'dark' ? '#f4f8ff' : '#0f172a' }}>
                  <CloseIcon />
                </IconButton>
                <div>
                  <p className="text-lg font-semibold">Edit profile</p>
                  <p className={theme.currentTheme === 'dark' ? 'text-sm text-[#9eb6d6]' : 'text-sm text-slate-500'}>Update your photo and profile details</p>
                </div>
              </div>

              <Button
                type="submit"
                variant="contained"
                sx={{
                  borderRadius: '999px',
                  px: 3,
                  textTransform: 'none',
                  fontWeight: 700,
                  bgcolor: theme.currentTheme === 'dark' ? '#0f3d8a' : '#1d4ed8',
                }}
              >
                Save
              </Button>
            </div>

            <div className="customeScrollbar overflow-y-scroll overflow-x-hidden max-h-[calc(90vh-76px)]">
              <div className="p-5 space-y-6">
                <div className="w-full rounded-[24px] overflow-hidden border" style={{ borderColor: theme.currentTheme === 'dark' ? 'rgba(255,255,255,0.08)' : 'rgba(226,232,240,0.9)' }}>
                  <div className="relative">
                    <img
                      src={
                        formik.values.backgroundImage ||
                        "https://cdn.pixabay.com/photo/2018/10/16/15/01/background-image-3751623_1280.jpg"
                      }
                      alt="Img"
                      className="w-full h-[14rem] object-cover object-center"
                    />
                    <div className="absolute inset-0 bg-gradient-to-t from-black/35 via-transparent to-transparent" />
                    <div className="absolute bottom-4 right-4 rounded-full bg-black/45 px-3 py-2 text-xs text-white backdrop-blur-md">
                      Click cover to change
                    </div>
                    <input
                      type="file"
                      className="absolute top-0 left-0 w-full h-full opacity-0 cursor-pointer"
                      onChange={handleImageChange}
                      name="backgroundImage"
                    />
                  </div>
                </div>

                <div className="flex items-start gap-4">
                  <div className="relative -mt-16 ml-2">
                    <Avatar
                      src={formik.values.image}
                      alt="Img"
                      sx={{
                        width: "7.5rem",
                        height: "7.5rem",
                        border: theme.currentTheme === 'dark' ? '4px solid #0a0a0a' : '4px solid #ffffff',
                        boxShadow: '0 10px 30px rgba(0,0,0,0.25)',
                      }}
                    />
                    <div className="absolute inset-0 rounded-full bg-black/35 opacity-0 hover:opacity-100 transition flex items-center justify-center text-white text-xs font-semibold pointer-events-none">
                      Change photo
                    </div>
                    <input
                      type="file"
                      className="absolute top-0 left-0 w-[7.5rem] h-[7.5rem] opacity-0 cursor-pointer rounded-full"
                      onChange={handleImageChange}
                      name="image"
                    />
                  </div>
                  <div className="flex-1 space-y-4 pt-2">
                    <TextField
                      fullWidth
                      id="fullName"
                      name="fullName"
                      label="Full Name"
                      value={formik.values.fullName}
                      onChange={formik.handleChange}
                      error={formik.touched.name && Boolean(formik.errors.fullName)}
                      helperText={formik.touched.name && formik.errors.fullName}
                      sx={{
                        "& .MuiInputLabel-root": { color: theme.currentTheme === 'dark' ? '#9eb6d6' : '#64748b' },
                        "& .MuiOutlinedInput-root": {
                          borderRadius: 3,
                          backgroundColor: theme.currentTheme === 'dark' ? '#111111' : '#ffffff',
                          color: theme.currentTheme === 'dark' ? '#f4f8ff' : '#0f172a',
                          '& fieldset': {
                            borderColor: theme.currentTheme === 'dark' ? 'rgba(255,255,255,0.12)' : '#cbd5e1',
                          },
                          '&:hover fieldset': {
                            borderColor: theme.currentTheme === 'dark' ? '#7fb5ff' : '#1d4ed8',
                          },
                          '&.Mui-focused fieldset': {
                            borderColor: theme.currentTheme === 'dark' ? '#7fb5ff' : '#1d4ed8',
                          },
                        },
                      }}
                    />
                    <TextField
                      fullWidth
                      multiline
                      rows={4}
                      id="bio"
                      name="bio"
                      label="Bio"
                      value={formik.values.bio}
                      onChange={formik.handleChange}
                      error={formik.touched.bio && Boolean(formik.errors.bio)}
                      helperText={formik.touched.bio && formik.errors.bio}
                      sx={{
                        "& .MuiInputLabel-root": { color: theme.currentTheme === 'dark' ? '#9eb6d6' : '#64748b' },
                        "& .MuiOutlinedInput-root": {
                          borderRadius: 3,
                          backgroundColor: theme.currentTheme === 'dark' ? '#111111' : '#ffffff',
                          color: theme.currentTheme === 'dark' ? '#f4f8ff' : '#0f172a',
                          '& fieldset': {
                            borderColor: theme.currentTheme === 'dark' ? 'rgba(255,255,255,0.12)' : '#cbd5e1',
                          },
                          '&:hover fieldset': {
                            borderColor: theme.currentTheme === 'dark' ? '#7fb5ff' : '#1d4ed8',
                          },
                          '&.Mui-focused fieldset': {
                            borderColor: theme.currentTheme === 'dark' ? '#7fb5ff' : '#1d4ed8',
                          },
                        },
                      }}
                    />
                    <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                      <TextField
                        fullWidth
                        id="website"
                        name="website"
                        label="Website"
                        value={formik.values.website}
                        onChange={formik.handleChange}
                        error={
                          formik.touched.website && Boolean(formik.errors.website)
                        }
                        helperText={formik.touched.website && formik.errors.website}
                        sx={{
                          "& .MuiInputLabel-root": { color: theme.currentTheme === 'dark' ? '#9eb6d6' : '#64748b' },
                          "& .MuiOutlinedInput-root": {
                            borderRadius: 3,
                            backgroundColor: theme.currentTheme === 'dark' ? '#111111' : '#ffffff',
                            color: theme.currentTheme === 'dark' ? '#f4f8ff' : '#0f172a',
                            '& fieldset': {
                              borderColor: theme.currentTheme === 'dark' ? 'rgba(255,255,255,0.12)' : '#cbd5e1',
                            },
                            '&:hover fieldset': {
                              borderColor: theme.currentTheme === 'dark' ? '#7fb5ff' : '#1d4ed8',
                            },
                            '&.Mui-focused fieldset': {
                              borderColor: theme.currentTheme === 'dark' ? '#7fb5ff' : '#1d4ed8',
                            },
                          },
                        }}
                      />
                      <TextField
                        fullWidth
                        id="location"
                        name="location"
                        label="Location"
                        value={formik.values.location}
                        onChange={formik.handleChange}
                        error={
                          formik.touched.location && Boolean(formik.errors.location)
                        }
                        helperText={formik.touched.location && formik.errors.location}
                        sx={{
                          "& .MuiInputLabel-root": { color: theme.currentTheme === 'dark' ? '#9eb6d6' : '#64748b' },
                          "& .MuiOutlinedInput-root": {
                            borderRadius: 3,
                            backgroundColor: theme.currentTheme === 'dark' ? '#111111' : '#ffffff',
                            color: theme.currentTheme === 'dark' ? '#f4f8ff' : '#0f172a',
                            '& fieldset': {
                              borderColor: theme.currentTheme === 'dark' ? 'rgba(255,255,255,0.12)' : '#cbd5e1',
                            },
                            '&:hover fieldset': {
                              borderColor: theme.currentTheme === 'dark' ? '#7fb5ff' : '#1d4ed8',
                            },
                            '&.Mui-focused fieldset': {
                              borderColor: theme.currentTheme === 'dark' ? '#7fb5ff' : '#1d4ed8',
                            },
                          },
                        }}
                      />
                    </div>
                  </div>
                </div>
                <div className="rounded-[24px] p-4 border space-y-1" style={{ borderColor: theme.currentTheme === 'dark' ? 'rgba(255,255,255,0.08)' : 'rgba(226,232,240,0.9)', background: theme.currentTheme === 'dark' ? '#111111' : '#f8fafc' }}>
                  <p className="text-sm uppercase tracking-[0.2em] opacity-70">Profile details</p>
                  <p className="text-base">Birth date · October 26, 1999</p>
                  <p className={theme.currentTheme === 'dark' ? 'text-sm text-[#9eb6d6]' : 'text-sm text-slate-600'}>
                    Edit professional profile
                  </p>
                </div>
              </div>
            </div>
            <BackdropComponent open={uploading}/>
          
          </form>
        </Box>
        
      </Modal>
      
    </div>
  );
};

export default ProfileModel;
