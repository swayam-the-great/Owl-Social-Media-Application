import { Button, Grid } from "@mui/material";
import React, { useEffect, useState } from "react";
import AuthModel from "./AuthModel";
import { useLocation, useNavigate } from "react-router-dom";
import { useDispatch, useSelector } from "react-redux";
import { GoogleLogin } from "@react-oauth/google";
import { loginWithGoogleAction } from "../../Store/Auth/Action";

const Authentication = () => {
  const [authModelOpen, setAuthModelOpen] = useState(false);
  const { theme } = useSelector((store) => store);
  const location = useLocation();
  const navigate = useNavigate();
  const dispatch = useDispatch();

  const handleAuthModelClose = () => {
    setAuthModelOpen(false);
    navigate("/");
  };

  const handleAuthModelOpen = (path) => {
    setAuthModelOpen(true);
    navigate(path);
  };

  useEffect(() => {
    if (location.pathname === "/signin" || location.pathname === "/signup") {
      setAuthModelOpen(true);
    }
  }, [location.pathname]);

  const loginWithGoole = (res) => {
    console.log("res : ", res);
    dispatch(loginWithGoogleAction(res));
    // return
  };

  return (
    <div className={theme.currentTheme === "dark" ? "min-h-screen bg-[#050505] text-[#e5efff]" : "min-h-screen bg-[#f7f8fc] text-slate-900"}>
      <Grid className="min-h-screen overflow-hidden" container>
        <Grid
          item
          xs={12}
          md={6}
          className="relative flex items-center justify-center px-6 py-12"
          sx={{
            background:
              theme.currentTheme === "dark"
                ? "radial-gradient(circle at top, rgba(29,155,240,0.35), transparent 34%), linear-gradient(180deg, #0c1220 0%, #050505 100%)"
                : "radial-gradient(circle at top, rgba(29,155,240,0.18), transparent 30%), linear-gradient(180deg, #ffffff 0%, #eef4ff 100%)",
          }}
        >
          <div className="absolute inset-0 opacity-60" aria-hidden="true">
            <div className="absolute left-10 top-10 h-40 w-40 rounded-full bg-[#1d9bf0]/20 blur-3xl" />
            <div className="absolute bottom-12 right-10 h-56 w-56 rounded-full bg-[#f59e0b]/20 blur-3xl" />
          </div>
          <div className="relative z-10 max-w-xl rounded-[2rem] border border-white/10 bg-black/10 p-8 backdrop-blur-xl shadow-2xl">
            <div className="flex items-center gap-4">
              <div className="flex h-16 w-16 items-center justify-center rounded-[1.25rem] bg-[#1d9bf0] text-3xl font-black text-white shadow-lg shadow-[#1d9bf0]/30">
                o
              </div>
              <div>
                <p className="text-sm uppercase tracking-[0.35em] text-[#1d9bf0]">owl</p>
                <h1 className={"text-5xl font-black tracking-tight " + (theme.currentTheme === "dark" ? "text-white" : "text-slate-900")}>
                  Fly in smarter.
                </h1>
              </div>
            </div>
            <p className={"mt-6 max-w-lg text-lg leading-8 " + (theme.currentTheme === "dark" ? "text-slate-300" : "text-slate-600")}>
              Share posts, follow conversations, and keep your feed focused in a clean Owl interface built for the theme you choose.
            </p>
            <div className="mt-8 grid gap-4 sm:grid-cols-2">
              <div className={theme.currentTheme === "dark" ? "rounded-2xl border border-white/10 bg-white/5 p-5" : "rounded-2xl border border-slate-200 bg-white p-5 shadow-sm"}>
                <p className="text-xs uppercase tracking-[0.3em] text-[#1d9bf0]">Focus</p>
                <p className="mt-3 text-sm leading-6 text-inherit">A calmer layout that keeps content and actions easy to scan.</p>
              </div>
              <div className={theme.currentTheme === "dark" ? "rounded-2xl border border-white/10 bg-white/5 p-5" : "rounded-2xl border border-slate-200 bg-white p-5 shadow-sm"}>
                <p className="text-xs uppercase tracking-[0.3em] text-[#f59e0b]">Themes</p>
                <p className="mt-3 text-sm leading-6 text-inherit">Dark and light palettes that follow the same visual language across the app.</p>
              </div>
            </div>
          </div>
        </Grid>

        <Grid
          item
          xs={12}
          md={6}
          className="flex items-center justify-center px-6 py-12"
          sx={{
            background:
              theme.currentTheme === "dark"
                ? "linear-gradient(180deg, #050505 0%, #090909 100%)"
                : "linear-gradient(180deg, #f7f8fc 0%, #fbfcff 100%)",
          }}
        >
          <div className={theme.currentTheme === "dark" ? "w-full max-w-lg rounded-[2rem] border border-white/10 bg-[#0a0a0a] p-8 shadow-2xl" : "w-full max-w-lg rounded-[2rem] border border-slate-200 bg-white p-8 shadow-[0_20px_60px_rgba(15,23,42,0.08)]"}>
            <div className="mb-8 flex items-center justify-between">
              <div>
                <p className="text-xs uppercase tracking-[0.35em] text-[#1d9bf0]">owl</p>
                <h2 className={"mt-2 text-3xl font-black " + (theme.currentTheme === "dark" ? "text-white" : "text-slate-900")}>
                  {location.pathname === "/signin" ? "Welcome back" : "Create your account"}
                </h2>
                <p className={"mt-2 text-sm " + (theme.currentTheme === "dark" ? "text-slate-400" : "text-slate-500")}>
                  {location.pathname === "/signin" ? "Sign in to continue your journey." : "Join Owl and start sharing."}
                </p>
              </div>
              <div className={theme.currentTheme === "dark" ? "rounded-2xl border border-white/10 bg-white/5 px-4 py-3 text-2xl font-black text-[#1d9bf0]" : "rounded-2xl border border-slate-200 bg-slate-50 px-4 py-3 text-2xl font-black text-[#1d9bf0]"}>
                o
              </div>
            </div>

            <div className="w-full">
              <GoogleLogin
                width={330}
                onSuccess={loginWithGoole}
                onError={() => {
                  console.log("Login Failed");
                }}
              />
              <p className={"py-5 text-center text-sm uppercase tracking-[0.25em] " + (theme.currentTheme === "dark" ? "text-slate-500" : "text-slate-400")}>or</p>
              <Button
                onClick={() => handleAuthModelOpen("/signup")}
                sx={{
                  width: "100%",
                  borderRadius: "999px",
                  py: "12px",
                  background: theme.currentTheme === "dark" ? "#0f3d8a" : "linear-gradient(135deg, #1d9bf0 0%, #f59e0b 100%)",
                  fontWeight: 800,
                }}
                variant="contained"
                size="large"
              >
                Create Owl account
              </Button>
              <p className={"mt-3 text-sm leading-6 " + (theme.currentTheme === "dark" ? "text-slate-400" : "text-slate-500")}>
                By signing up, you agree to the Terms of Service and Privacy Policy, including Cookie Use.
              </p>
            </div>

            <div className="mt-8">
              <h3 className={"mb-4 text-lg font-bold " + (theme.currentTheme === "dark" ? "text-white" : "text-slate-900")}>
                Already have an account?
              </h3>
              <Button
                onClick={() => handleAuthModelOpen("/signin")}
                sx={{
                  width: "100%",
                  borderRadius: "999px",
                  py: "12px",
                  borderColor: theme.currentTheme === "dark" ? "rgba(255,255,255,0.16)" : "rgba(15,23,42,0.12)",
                  color: theme.currentTheme === "dark" ? "#f4f8ff" : "#0f172a",
                  fontWeight: 800,
                }}
                variant="outlined"
                size="large"
              >
                Sign in to Owl
              </Button>
            </div>
          </div>
        </Grid>
      </Grid>
      <AuthModel isOpen={authModelOpen} handleClose={handleAuthModelClose} />
    </div>
  );
};

export default Authentication;
