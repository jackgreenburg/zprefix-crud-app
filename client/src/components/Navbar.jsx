import { NavLink, useNavigate } from 'react-router-dom';
import { useAuth } from '../AuthContext';

const linkStyle = ({ isActive }) => ({
  color: 'inherit',
  textDecoration: 'none',
  fontWeight: isActive ? 'bold' : 'normal',
});

export default function Navbar() {
  const { user, logout } = useAuth();
  const navigate = useNavigate();

  async function handleLogout() {
    logout();
    void navigate('/items');
  }

  return (
    <nav
      style={{
        display: 'flex',
        alignItems: 'center',
        gap: '1rem',
        padding: '1rem',
        borderBottom: '1px solid #ccc',
        marginBottom: '1rem',
      }}
    >
      <NavLink to="/items" end style={linkStyle}>
        All Items
      </NavLink>
      {user && (
        <NavLink to="/inventory" style={linkStyle}>
          My Inventory
        </NavLink>
      )}
      {user && (
        <NavLink to="/items/new" style={linkStyle}>
          New Item
        </NavLink>
      )}

      <div style={{ marginLeft: 'auto', display: 'flex', alignItems: 'center', gap: '1rem' }}>
        {user ? (
          <>
            <span>Hi, {user.first_name}</span>
            <button onClick={handleLogout} className="button">
              Log Out
            </button>
          </>
        ) : (
          <>
            <NavLink to="/login" style={linkStyle}>
              Log In
            </NavLink>
            <NavLink to="/register" style={linkStyle}>
              Create Account
            </NavLink>
          </>
        )}
      </div>
    </nav>
  );
}
