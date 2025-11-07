import { Link, Route, Routes, useNavigate } from "react-router-dom";
import Login from "./pages/Login";
import Shifts from "./pages/Shifts";

export default function App() {
  const navigate = useNavigate();
  const token = localStorage.getItem("token");

  function logout() {
    localStorage.removeItem("token");
    navigate("/login");
  }

  return (
    <div className="app-shell">
      <nav className="app-nav">
        <div className="link-group">
          <Link to="/">Shifts</Link>
          {!token && <Link to="/login">Login</Link>}
        </div>
        {token && (
          <button className="glass-button" onClick={logout}>
            Logout
          </button>
        )}
      </nav>
      <div className="content-card">
        <Routes>
          <Route path="/" element={<Shifts />} />
          <Route path="/login" element={<Login />} />
        </Routes>
      </div>
    </div>
  );
}


