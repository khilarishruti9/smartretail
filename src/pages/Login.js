import { Link, useNavigate } from "react-router-dom";
import "../Login.css";

function Login() {
  const navigate = useNavigate();

  const handleLogin = (e) => {
    e.preventDefault();

    alert("Login Successful");
    navigate("/dashboard");
  };

  return (
    <div className="login-container">
      <div className="login-box">

        <div className="left">
          <h1>Smart Retail Management Portal</h1>

          <p>
            Welcome Back! Login to manage products,
            inventory, customers and sales.
          </p>
        </div>

        <div className="right">
          <h2>Login</h2>

          <input
            type="email"
            placeholder="Enter Email"
          />

          <input
            type="password"
            placeholder="Enter Password"
          />

          <button onClick={handleLogin}>
            Login
          </button>

          <p>
            Don't have an account?
            <Link to="/register"> Register</Link>
          </p>

        </div>

      </div>
    </div>
  );
}

export default Login;