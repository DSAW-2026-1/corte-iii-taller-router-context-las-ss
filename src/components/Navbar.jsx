import { Link, useNavigate } from "react-router-dom";
import { useAuth } from "../context/AuthContext";

export default function Navbar() {
  const { user, logout } = useAuth();
  const navigate = useNavigate();

  function handleLogout() {
    logout();
    navigate("/");
  }

  return (
    <nav className="navbar">
      <div className="nav-links">
        {user && <Link to="/home">Inicio</Link>}
        {user && <Link to="/about">Acerca de</Link>}
        {!user && <Link to="/">Login</Link>}
      </div>
      {user && (
        <div className="nav-user">
          <span>{user.username}</span>
          <button onClick={handleLogout}>Cerrar sesión</button>
        </div>
      )}
    </nav>
  );
}
