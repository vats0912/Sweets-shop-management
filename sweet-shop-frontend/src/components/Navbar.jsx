import { Link, useNavigate } from "react-router-dom";
import { useEffect, useState } from "react";

export default function Navbar() {
  const [isLoggedIn, setIsLoggedIn] = useState(false);
  const [role, setRole] = useState(null);
  const navigate = useNavigate();

  useEffect(() => {
    const token = localStorage.getItem("token");
    const userRole = localStorage.getItem("role");
    setIsLoggedIn(!!token);
    setRole(userRole);
  }, []);

  const handleLogout = () => {
    localStorage.removeItem("token");
    localStorage.removeItem("role");
    setIsLoggedIn(false);
    setRole(null);
    navigate("/login");
  };

  return (
    <nav className="bg-pink-600 text-white px-6 py-3 flex justify-between items-center shadow-md">
      <h1 className="text-xl font-bold">🍭 Sweet Shop</h1>
      <div className="space-x-4">
        <Link to="/" className="hover:text-yellow-200">Dashboard</Link>
        {isLoggedIn ? (
          <>
            {role === "ADMIN" && (
              <Link to="/admin" className="hover:text-yellow-200">Admin</Link>
            )}
            <button
              onClick={handleLogout}
              className="bg-yellow-500 px-3 py-1 rounded hover:bg-yellow-600"
            >
              Logout
            </button>
          </>
        ) : (
          <>
            <Link to="/login" className="hover:text-yellow-200">Login</Link>
            <Link to="/register" className="hover:text-yellow-200">Register</Link>
          </>
        )}
      </div>
    </nav>
  );
}