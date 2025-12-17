import { FaHome, FaBlog, FaChartBar } from "react-icons/fa"

function Sidebar({ sidebarOpen }) {
  return (
    <div
      className={`fixed left-0 bottom-0 h-[calc(100vh)] w-64 
      bg-gray-800 text-white z-40
      transition-transform duration-300
      ${sidebarOpen ? "translate-x-0" : "-translate-x-full"}`}
    >
      <h1 className="text-lg font-bold p-4 border-b border-gray-700">
        Admin Panel
      </h1>

      <ul className="p-3 space-y-2">
        <li className="flex items-center gap-3 px-3 py-2 rounded hover:bg-sky-500 cursor-pointer bg-gray-600">
          <FaHome />
          <span>Home</span>
        </li>

<li className="flex items-center gap-3 px-3 py-2 rounded hover:bg-sky-500 cursor-pointer  bg-gray-600">
          <FaBlog />
          <span>About Us</span>
        </li>
        <li className="flex items-center gap-3 px-3 py-2 rounded hover:bg-sky-500 cursor-pointer  bg-gray-600">
          <FaBlog />
          <span>Blogs</span>
        </li>
        <li className="flex items-center gap-3 px-3 py-2 rounded hover:bg-sky-500 cursor-pointer  bg-gray-600">
          <FaBlog />
          <span>Contacts</span>
        </li>

        <li className="flex items-center gap-3 px-3 py-2 rounded hover:bg-sky-500 cursor-pointer  bg-gray-600">
          <FaChartBar />
          <span>Reports</span>
        </li>
      </ul>
    </div>
  )
}

export default Sidebar
