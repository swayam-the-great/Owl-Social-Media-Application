import { Button, Grid, TextField } from "@mui/material";
import { useFormik } from "formik";
import React from "react";
import { useDispatch } from "react-redux";
import { useSelector } from "react-redux";
import * as Yup from "yup";
import { loginUser } from "../../Store/Auth/Action";

const validationSchema = Yup.object().shape({
  email: Yup.string().email("Invalid email").required("Email is required"),
  password: Yup.string()
    .required("Password is required")
    .min(6, "Password must be at least 6 characters"),
});

const SigninForm = () => {
  const dispatch = useDispatch();
  const { theme } = useSelector((store) => store);
  
  const formik = useFormik({
    initialValues: {
      email: "",
      password: "",
    },
    validationSchema,
    onSubmit: (values) => {
      console.log(values);
      dispatch(loginUser(values));
    },
  });

  return (
    <form onSubmit={formik.handleSubmit}>
      <Grid container spacing={2}>
        <Grid item xs={12}>
          <TextField
            className="w-full"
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
            sx={{
              '& .MuiInputBase-root': {
                bgcolor: theme.currentTheme === 'dark' ? '#0a0a0a' : '#ffffff',
                color: theme.currentTheme === 'dark' ? '#d7e8ff' : '#0f172a',
                borderRadius: 1,
              },
            }}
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
            sx={{
              '& .MuiInputBase-root': {
                bgcolor: theme.currentTheme === 'dark' ? '#0a0a0a' : '#ffffff',
                color: theme.currentTheme === 'dark' ? '#d7e8ff' : '#0f172a',
                borderRadius: 1,
              },
            }}
          />
        </Grid>

        <Grid className="mt-20" item xs={12}>
          <Button
            type="submit"
            sx={{
              width: "100%",
              borderRadius: "29px",
              py: "15px",
              background: theme.currentTheme === 'dark' ? '#0f3d8a' : 'linear-gradient(135deg, #1d9bf0 0%, #f59e0b 100%)',
            }}
            variant="contained"
            size="large"
          >
            Signin
          </Button>
        </Grid>
      </Grid>
    </form>
  );
};

export default SigninForm;
