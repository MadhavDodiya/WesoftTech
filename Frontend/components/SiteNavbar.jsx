import { Link, NavLink, useNavigate } from "react-router-dom";
import { useAuth } from "../context/AuthContext.jsx";

const navItems = [
  { label: "Home", path: "/" },
  { label: "About", path: "/about" },
  { label: "Services", path: "/services" },
  { label: "Portfolio", path: "/portfolio" },
  { label: "Pricing", path: "/pricing" },
  { label: "Contact", path: "/contact" }
];

const SiteNavbar = () => {
  const { isAuthenticated, isAdmin, logout } = useAuth();
  const navigate = useNavigate();

  const handleLogout = () => {
    logout();
    navigate("/login");
  };

  return (
    <nav className="navbar navbar-expand-lg navbar-light site-navbar sticky-top">
      <div className="container">
        <Link className="navbar-brand brand-mark" to="/">
          WesoftTech Solution
        </Link>
        <button
          className="navbar-toggler border-0"
          type="button"
          data-bs-toggle="collapse"
          data-bs-target="#mainNavbar"
          aria-controls="mainNavbar"
          aria-expanded="false"
          aria-label="Toggle navigation"
        >
          <span className="navbar-toggler-icon" />
        </button>
        <div className="collapse navbar-collapse" id="mainNavbar">
          <ul className="navbar-nav ms-auto align-items-lg-center">
            {navItems.map((item) => (
              <li className="nav-item" key={item.path}>
                <NavLink
                  end={item.path === "/"}
                  className={({ isActive }) =>
                    `nav-link px-lg-3 ${isActive ? "active fw-semibold" : ""}`
                  }
                  to={item.path}
                >
                  {item.label}
                </NavLink>
              </li>
            ))}
            {isAuthenticated && isAdmin ? (
              <>
                <li className="nav-item">
                  <NavLink className="nav-link px-lg-3" to="/dashboard">
                    Dashboard
                  </NavLink>
                </li>
                <li className="nav-item ms-lg-2">
                  <button type="button" className="btn btn-outline-dark btn-sm" onClick={handleLogout}>
                    Logout
                  </button>
                </li>
              </>
            ) : (
              <>
                <li className="nav-item ms-lg-2 mt-2 mt-lg-0">
                  <Link to="/login" className="btn btn-outline-dark btn-sm">
                    Admin Login
                  </Link>
                </li>
                <li className="nav-item ms-lg-2 mt-2 mt-lg-0">
                  <Link to="/contact" className="btn btn-brand btn-sm">
                    Start Project
                  </Link>
                </li>
              </>
            )}
          </ul>
        </div>
      </div>
    </nav>
  );
};

export default SiteNavbar;
