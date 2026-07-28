import { Link } from "react-router-dom";
import { useForm } from "react-hook-form";
import FormInput from "../components/FormInput";
import "../styles/Signup.css";
import { Button, Typography, Paper, Box } from "@mui/material";

function Signup() {
  const {
    register,
    handleSubmit,
    formState: { errors },
  } = useForm();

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
          />

          {errors.fullName && (
            <Typography color="error" variant="body2">
              {errors.fullName.message}
            </Typography>
          )}

          <FormInput
            type="email"
            name="email"
            label="Email"
            required
            register={register}
          />

          {errors.email && (
            <Typography color="error" variant="body2">
              {errors.email.message}
            </Typography>
          )}

          <FormInput
            type="password"
            name="password"
            label="Password"
            required
            register={register}
          />

          {errors.password && (
            <Typography color="error" variant="body2">
              {errors.password.message}
            </Typography>
          )}

          <Button
            type="submit"
            variant="contained"
            fullWidth
            sx={{ mt: 2 }}
          >
            Sign Up
          </Button>

          <p>
            Already have an account? <Link to="/">Login</Link>
          </p>
        </form>
      </Paper>
    </Box>
  );
}

export default Signup;