import { Link } from "react-router-dom";
import '../styles/App.css';
function Signup() {
  return (
    <div className="container">
      <div className="login-box">
        <h2>Sign Up</h2>

        <form>
          <label>Full Name</label>
          <input
            type="text"
            placeholder="Enter your full name"
          />

          <label>Email</label>
          <input
            type="email"
            placeholder="Enter your email"
          />

          <label>Password</label>
          <input
            type="password"
            placeholder="Create password"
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