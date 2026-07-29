import { Link } from "react-router-dom";
import { useForm } from "react-hook-form";
import FormInput from "../components/FormInput";
import '../styles/Login.css';
import { Button, Typography, Paper, Box } from "@mui/material";
function Login() {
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
      width: "100vw",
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
  Login
</Typography>

<form onSubmit={handleSubmit(onSubmit)}>
        <FormInput
  type="email"
  name="email"
  label="Email"
  required={true}
  register={register}
  error={errors.email}

/>


         
          <FormInput
  type="password"
  name="password"
  label="Password"
  required={true}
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
  Don't have an account? <Link to="/signup">Sign Up</Link>
</p>
        </form>
      </Paper>
    </Box>
  );
}

export default Login;