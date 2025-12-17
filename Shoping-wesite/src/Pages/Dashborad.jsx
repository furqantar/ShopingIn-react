import React from "react";

import Card from "./Card";
import { FaBlog, FaChartBar, FaCog, FaHome } from "react-icons/fa";
function Dashborad() {
  return (
    <div className="grid grid-cols-1 sm:grid-cols-1 md:grid-cols-1 lg:grid-cols-2 gap-4">
      {/* Card 1 */}
      <div className=" shadow-lg rounded p-4 bg-gray-500">
        <h2 className="font-bold mb-2 flex justify-center items-center">
          <FaHome className="text-3xl text-white" />
        </h2>
        <h3 className="text-white flex justify-center text-center text-3xl">UI Desgin</h3>
        <p className="text-xl mt-3">UI (User Interface) refers to how a website or app looks. It includes colors, buttons, icons, fonts,</p>
      </div>

      {/* Card 2 */}
     <div className=" shadow-lg rounded p-4 bg-gray-500">
        <h2 className="font-bold mb-2 flex justify-center items-center">
          <FaCog className="text-3xl text-white" />
        </h2>
        <h3 className="text-white flex justify-center text-center text-3xl">UX Desgin</h3>
        <p className="text-xl mt-3">UX (User Experience) refers to how users feel when they use a website or app.
           Good UX ensures the product</p>
      </div>

      {/* Card 3 */}
     <div className=" shadow-lg rounded p-4 bg-gray-500">
        <h2 className="font-bold mb-2 flex justify-center items-center">
          <FaBlog className="text-3xl text-white" />
        </h2>
        <h3 className="text-white flex justify-center text-center text-3xl">Blogs</h3>
        <p className="text-xl mt-3">A blog is a type of website or a section of a website where people 
          regularly publish written content called blog posts.
          </p>
      </div>

      {/* Card 4 */}
       <div className=" shadow-lg rounded p-4 bg-gray-500">
        <h2 className="font-bold mb-2 flex justify-center items-center">
          <FaChartBar className="text-3xl text-white" />
        </h2>
        <h3 className="text-white flex justify-center text-center text-3xl">Reports</h3>
        <p className="text-xl mt-3">A blog is a type of website or a section of a website where people 
          regularly publish written content called blog posts.
          </p>
      </div>

    </div>
  );
}

export default Dashborad;
