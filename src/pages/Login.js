import { Link, useNavigate } from "react-router-dom";
import { useDispatch } from "react-redux";
import { setUser } from "../redux/slice/userSlice";

import { signInWithEmailAndPassword } from "firebase/auth";
import { doc, getDoc } from "firebase/firestore";
import { auth, db } from "../firebase/firebaseConfig";

import { useForm } from "react-hook-form";
import FormInput from "../components/FormInput";
import "../styles/Login.css";

import * as yup from "yup";
import { yupResolver } from "@hookform/resolvers/yup";

import {
  Button,
  Typography,
  Paper,
  Box,
  useTheme,
} from "@mui/material";

const loginSchema = yup.object({
  email: yup
    .string()
    .email("Enter a valid email")
    .required("Email is required"),

  password: yup
    .string()
    .required("Password is required"),
});

function Login() {
  const {
    register,
    handleSubmit,
    formState: { errors },
  } = useForm({
    resolver: yupResolver(loginSchema),
  });

  const theme = useTheme();
  const navigate = useNavigate();
  const dispatch = useDispatch();

  const onSubmit = async (data) => {
    try {
      const userCredential =
        await signInWithEmailAndPassword(
          auth,
          data.email,
          data.password
        );

      const user = userCredential.user;

      console.log("Login successful:", user);

      const userDoc = await getDoc(
        doc(db, "users", user.uid)
      );

      if (!userDoc.exists()) {
        throw new Error("User information not found.");
      }

      const userData = userDoc.data();

      console.log("Firestore user:", userData);

      dispatch(
        setUser({
          user: {
            uid: user.uid,
            email: user.email,
            fullName: userData.fullName,
          },
          token: await user.getIdToken(),
        })
      );

      alert("Login successful!");

      navigate("/dashboard");
    } catch (error) {
      console.error("Login error:", error);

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
        width: "100vw",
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
          Login
        </Typography>

        <form onSubmit={handleSubmit(onSubmit)}>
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

          <Button
            type="submit"
            variant="contained"
            fullWidth
            sx={{ mt: 2 }}
          >
            Login
          </Button>

          <p className="form-link">
            Don't have an account?{" "}
            <Link
              to="/signup"
              style={{
                color: theme.palette.primary.main,
              }}
            >
              Sign Up
            </Link>
          </p>
        </form>
      </Paper>
    </Box>
  );
}

export default Login;