import { Link } from "react-router-dom";
import "../Welcome.css";

function Welcome() {
  return (
    <div className="welcome-container">
      <div className="overlay">
        <div className="welcome-content">
          <h1>Smart Retail Management Portal</h1>
          <p>
            Manage your products, inventory, customers, orders and sales
            efficiently with one powerful dashboard.
          </p>

          <div className="btn-group">
            <Link to="/login" className="btn login-btn">
              Login
            </Link>

            <Link to="/register" className="btn register-btn">
              Register
            </Link>
          </div>
        </div>
      </div>
    </div>
  );
}

export default Welcome;