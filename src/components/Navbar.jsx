import { Link, useNavigate } from "react-router-dom";
import { logout } from "../firebase/auth";
import { useStore } from "../store/useStore";

export default function Navbar() {
  const { user, setUser } = useStore();
  const navigate = useNavigate();

  const handleLogout = async () => {
    await logout();
    setUser(null);
    navigate("/login");
  };

  return (
    <nav className="flex justify-between items-center p-4 shadow-md bg-white">
      {/* Logo */}
      <Link to="/" className="text-xl font-bold text-blue-600">
        MarketPlace
      </Link>

      {/* Search shortcut */}
      <div className="hidden md:block w-1/3">
        <input
          placeholder="Search items..."
          className="border p-2 w-full rounded"
        />
      </div>

      {/* Actions */}
      <div className="flex items-center gap-4">
        <Link to="/create" className="text-green-600 font-medium">
          Sell Item
        </Link>

        {user ? (
          <>
            <Link to="/dashboard" className="text-gray-700">
              Dashboard
            </Link>

            <button
              onClick={handleLogout}
              className="bg-red-500 text-white px-3 py-1 rounded"
            >
              Logout
            </button>
          </>
        ) : (
          <Link to="/login" className="text-blue-600">
            Login
          </Link>
        )}
      </div>
    </nav>
  );
}