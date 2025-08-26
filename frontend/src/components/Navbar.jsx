import { Link } from "react-router-dom";

export default function Navbar() {
  const token = localStorage.getItem("token"); // check if user is logged in

  return (
    <nav className="bg-white shadow-md px-6 py-4 relative flex items-center">
   
      <div className="absolute left-1/2 transform -translate-x-1/2 text-3xl font-extrabold text-blue-600">
        <Link to="/">URLSHORTENER</Link>
      </div>


      <div className="ml-auto flex gap-4">
        {token && (
          <Link
            to="/dashboard"
            className="bg-gray-200 text-gray-800 px-4 py-2 rounded hover:bg-gray-300 transition"
          >
            My URLs
          </Link>
        )}
        {!token && (
          <Link
            to="/login"
            className="bg-blue-600 text-white px-4 py-2 rounded hover:bg-blue-700 transition"
          >
            Login
          </Link>
        )}
      </div>
    </nav>
  );
}
