import { Link } from "react-router-dom";
import FormInput from "../components/FormInput";
import "../styles/Signup.css";
import { Button, Typography, Paper, Box } from "@mui/material";

function Signup() {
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

        <form>
          <FormInput
            type="text"
            name="fullName"
            label="Full Name"
            required
          />

          <FormInput
            type="email"
            name="email"
            label="Email"
            required
          />

          <FormInput
            type="password"
            name="password"
            label="Password"
            required
          />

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