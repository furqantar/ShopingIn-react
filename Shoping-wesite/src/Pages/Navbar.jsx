import { FaBars, FaSearch } from "react-icons/fa";
import { Link } from "react-router-dom";

function Navbar({ sidebarOpen, setSidebarOpen }) {
  return (
    <header
      className={`fixed top-0 left-0 bg-gray-800 shadow-md z-50 transition-all duration-400
        ${sidebarOpen ? "lg:left-64 lg:w-[calc(100%-16rem)]" : "lg:left-0 lg:w-full"} 
        w-full`} 
    >
      <div className="h-15 px-4 flex items-center">

        {/* FaBars + React Components */}
        <div className="flex items-center">
          <button
            onClick={() => setSidebarOpen(!sidebarOpen)}
            className="text-xl text-white flex items-center"
          >
            <FaBars className="mt-1" />
            <span className="hidden lg:block text-white font-semibold ml-2">
              React Components
            </span>
          </button>
        </div>

        {/* Search (lg only, centered) */}
        <div className="hidden lg:flex relative w-72 mx-auto">
          <FaSearch className="absolute left-3 top-1/2 -translate-y-1/2 text-white" />
          <input
            type="text"
            placeholder="Search"
            className="w-full pl-10 py-1.5 rounded border outline-none text-white"
          />
        </div>

        {/* Right side buttons */}
        <div className="ml-auto flex gap-2 ">
          <Link
            to="/login"
            className="bg-blue-600 text-white px-3 py-1 rounded text-sm"
          >
            Login
          </Link>
          <Link
            to="/register"
            className="bg-green-600 text-white px-3 py-1 rounded text-sm"
          >
            Register
          </Link>
        </div>

      </div>
    </header>
  );
}

export default Navbar;
