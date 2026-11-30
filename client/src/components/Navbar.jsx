import { Link, NavLink, useNavigate } from 'react-router-dom';
import { useAuth } from '../AuthContext';

export default function Navbar() {
  const { user, logout } = useAuth();
  const navigate = useNavigate();

  async function handleLogout() {
    logout();
    void navigate('/items');
  }

  return (
    <nav className="navbar">
      <Link to="/items">
        <img src="/frog.svg" alt="Home" className="navbar-logo" />
      </Link>
      <NavLink to="/items" end className="nav-link">
        All Items
      </NavLink>
      {user && (
        <NavLink to="/inventory" className="nav-link">
          My Inventory
        </NavLink>
      )}
      {user && (
        <NavLink to="/items/new" className="nav-link">
          New Item
        </NavLink>
      )}

      <div className="navbar-right">
        {user ? (
          <>
            <span>Hi, {user.first_name}</span>
            <button onClick={handleLogout} className="button">
              Log Out
            </button>
          </>
        ) : (
          <>
            <NavLink to="/login" className="nav-link">
              Log In
            </NavLink>
            <NavLink to="/register" className="nav-link">
              Create Account
            </NavLink>
          </>
        )}
      </div>
    </nav>
  );
}
