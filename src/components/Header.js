import "./Header.css";
import {
  FaSearch,
  FaBell,
  FaUserCircle
} from "react-icons/fa";

function Header() {
  return (
    <div className="header">

      <div className="search-box">
        <FaSearch />
        <input
          type="text"
          placeholder="Search products..."
        />
      </div>

      <div className="header-right">

        <div className="notification">
          <FaBell />
          <span>3</span>
        </div>

        <div className="profile">
          <FaUserCircle className="profile-icon" />

          <div>
            <h4>Admin</h4>
            <p>Super Admin</p>
          </div>

        </div>

      </div>

    </div>
  );
}

export default Header;