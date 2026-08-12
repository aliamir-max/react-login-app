import { Link } from "react-router-dom";
import { useForm } from "react-hook-form";
import FormInput from "../components/FormInput";
import "../styles/Signup.css";

import * as yup from "yup";
import { yupResolver } from "@hookform/resolvers/yup";

import {
  Button,
  Typography,
  Paper,
  Box,
  useTheme,
} from "@mui/material";

const signupSchema = yup.object({
  fullName: yup
    .string()
    .required("Full name is required"),

  email: yup
    .string()
    .email("Enter a valid email")
    .required("Email is required"),

  password: yup
    .string()
    .min(8, "Password must be at least 8 characters")
    .matches(
      /\d/,
      "Password must contain at least one number"
    )
    .matches(
      /[!@#$%^&*(),.?":{}|<>]/,
      "Password must contain at least one special character"
    )
    .required("Password is required"),

  confirmPassword: yup
    .string()
    .oneOf(
      [yup.ref("password")],
      "Passwords do not match"
    )
    .required("Confirm password is required"),
});

function Signup() {
  const {
    register,
    handleSubmit,
    formState: { errors },
  } = useForm({
    resolver: yupResolver(signupSchema),
  });

  const theme = useTheme();

  const onSubmit = async (data) => {
    try {
      const response = await fetch(
        "https://reqres.in/api/register",
        {
          method: "POST",
          headers: {
            "Content-Type": "application/json",
            "x-api-key": "reqres_0460b682cecb4d76bbb482e645e590bf",
          },
          body: JSON.stringify({
            email: data.email,
            password: data.password,
          }),
        }
      );

      const result = await response.json();

      if (!response.ok) {
        throw new Error(
          result.error || "Registration failed"
        );
      }

      console.log(
        "Registration successful:",
        result
      );

      alert("Registration successful!");
    } catch (error) {
      console.error(
        "Registration error:",
        error
      );

      alert(error.message);
    }
  };

  return (
    <Box
      sx={{
        display: "flex",
        justifyContent: "center",
        alignItems: "center",
        minHeight: "100vh",
        width: "100%",
        background:
          "linear-gradient(135deg, #4facfe, #00f2fe)",
      }}
    >
      <Paper
        elevation={6}
        className="login-box"
        sx={{
          width: 380,
          p: 4,
          borderRadius: 3,
        }}
      >
        <Typography
          variant="h4"
          align="center"
          gutterBottom
        >
          Sign Up
        </Typography>

        <form onSubmit={handleSubmit(onSubmit)}>
          <FormInput
            type="text"
            name="fullName"
            label="Full Name"
            register={register}
            error={errors.fullName}
          />

          <FormInput
            type="email"
            name="email"
            label="Email"
            register={register}
            error={errors.email}
          />

          <FormInput
            type="password"
            name="password"
            label="Password"
            register={register}
            error={errors.password}
          />

          <FormInput
            type="password"
            name="confirmPassword"
            label="Confirm Password"
            register={register}
            error={errors.confirmPassword}
          />

          <Button
            type="submit"
            variant="contained"
            fullWidth
            sx={{ mt: 2 }}
          >
            Sign Up
          </Button>

          <p className="form-link">
            Already have an account?{" "}
            <Link
              to="/login"
              style={{
                color: theme.palette.primary.main,
              }}
            >
              Login
            </Link>
          </p>
        </form>
      </Paper>
    </Box>
  );
}

export default Signup;