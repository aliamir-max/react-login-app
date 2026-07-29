import { Link } from "react-router-dom";
import { useForm } from "react-hook-form";
import FormInput from "../components/FormInput";
import "../styles/Signup.css";
import { Button, Typography, Paper, Box } from "@mui/material";

function Signup() {
  const {
    register,
    handleSubmit,
    watch,
    formState: { errors },
  } = useForm();
  const password = watch("password");

  const onSubmit = (data) => {
    console.log(data);
  };

  return (
    <Box
      sx={{
        display: "flex",
        justifyContent: "center",
        alignItems: "center",
        minHeight: "100vh",
        width: "100%",
        background: "linear-gradient(135deg, #4facfe, #00f2fe)",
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
        <Typography variant="h4" align="center" gutterBottom>
          Sign Up
        </Typography>

        <form onSubmit={handleSubmit(onSubmit)}>
          <FormInput
            type="text"
            name="fullName"
            label="Full Name"
            required
            register={register}
            error={errors.fullName}

          />

          

          <FormInput
            type="email"
            name="email"
            label="Email"
            required
            register={register}
            error={errors.email}

          />

          
          <FormInput
            type="password"
            name="password"
            label="Password"
            required
            register={register}
            error={errors.password}

          />

         
  <FormInput
  type="password"
  name="confirmPassword"
  label="Confirm Password"
  required
  register={register}
  error={errors.confirmPassword}

  validation={{
    validate: (value) =>
      value === password || "Passwords do not match",
  }}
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
  Already have an account? <Link to="/">Login</Link>
</p>
        </form>
      </Paper>
    </Box>
  );
}

export default Signup;