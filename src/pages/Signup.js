import { Link } from "react-router-dom";
import FormInput from "../components/FormInput";
import '../styles/Signup.css';
function Signup() {
  return (
    <div className="container">
      <div className="login-box">
        <h2>Sign Up</h2>

        <form>
          <label>Full Name</label>
          <FormInput
  type="text"
  name="fullName"
  placeholder="Enter your full name"
  required={true}
/>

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
  placeholder="Create password"
  required={true}
/>

          <button type="submit">Sign Up</button>

          <p>
            Already have an account? <Link to="/">Login</Link>
          </p>
        </form>
      </div>
    </div>
  );
}

export default Signup;