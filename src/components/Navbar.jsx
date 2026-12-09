
import { Link } from "react-router-dom";
import "./Navbar.css";

function Navbar() {
  return (
    <nav className="navbar">
      <Link to="/" className="logo">
        🍊 SmartBite
      </Link>

      <div className="nav-links">
        <Link to="/">Home</Link>
        <Link to="/discover">Discover Food</Link>
        <Link to="/recommendations">Recommendations</Link>
        <Link to="/budget">Budget Planner</Link>
        <Link to="/group-feast">Group Feast</Link>
      </div>

      <Link to="/login" className="login-btn">
        Login
      </Link>
    </nav>
  );
}

export default Navbar;
