import "./login.css";
import { Link } from "react-router-dom";

function Login() {
  return (
    <div className="login-container">

      <div className="login-card">

        <h1>🩸 Blood Bank</h1>

        <input type="email" placeholder="Email" />

        <input type="password" placeholder="Password" />

        <button>Login</button>

        <p>
          Don't have account?
          <Link to="/signup"> Signup</Link>
        </p>

      </div>

    </div>
  );
}

export default Login;