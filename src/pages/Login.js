import { Link } from "react-router-dom";
import FormInput from "../components/FormInput";
import '../styles/Login.css';
function Login() {
  return (
    <div className="container">
      <div className="login-box">
        <h2>Login</h2>

        <form>
        <label>Email</label>
        <FormInput
  type="email"
  name="email"
  placeholder="Enter your email"
  required={true}
/>

          <label>Password</label>
          <FormInput
  type="password"
  name="password"
  placeholder="Enter your password"
  required={true}
/>

          <button type="submit">Login</button>

          <p>
            Don't have an account? <Link to="/signup">Sign Up</Link>
          </p>
        </form>
      </div>
    </div>
  );
}

export default Login;