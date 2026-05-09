import "./signup.css";
import { Link } from "react-router-dom";

function Signup() {
  return (
    <div className="signup-container">
      <div className="signup-card">

        <h1>Create Account</h1>

        <input type="text" placeholder="Name" />

        <input type="email" placeholder="Email" />

        <input type="password" placeholder="Password" />

        <button>Signup</button>

        <p>
          Already have account?
          <Link to="/"> Login</Link>
        </p>

      </div>
    </div>
  );
}

export default Signup;