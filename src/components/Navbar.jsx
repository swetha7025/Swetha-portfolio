import { useState } from "react";
import { FaBars, FaTimes } from "react-icons/fa";

const Navbar = () => {
  const [open, setOpen] = useState(false);

  return (
    <nav className="fixed w-full z-50 
    bg-gradient-to-r from-[#0f172a]/90 via-[#1e293b]/90 to-[#1d4ed8]/90 
    backdrop-blur-md border-b border-blue-500/20">

      <div className="max-w-6xl mx-auto flex justify-between items-center p-4">

        {/* Logo */}
        <h1 className="text-xl sm:text-2xl font-bold 
        bg-gradient-to-r from-blue-400 to-blue-600 
        bg-clip-text text-transparent">
          Swetha
        </h1>

        {/* Desktop Menu */}
        <ul className="hidden md:flex gap-8 text-sm font-medium text-gray-200">
          {["home", "about", "skills", "projects", "contact"].map((item) => (
            <li key={item}>
              <a
                href={`#${item}`}
                className="hover:text-blue-400 transition duration-300"
              >
                {item.charAt(0).toUpperCase() + item.slice(1)}
              </a>
            </li>
          ))}
        </ul>

        {/* Mobile Icon */}
        <div
          className="md:hidden text-2xl text-white cursor-pointer"
          onClick={() => setOpen(!open)}
        >
          {open ? <FaTimes /> : <FaBars />}
        </div>
      </div>

      {/* Mobile Menu */}
      <div
        className={`md:hidden absolute w-full left-0 
        bg-[#0f172a]/95 backdrop-blur-lg border-t border-blue-500/20
        transition-all duration-300 ease-in-out
        ${open ? "top-16 opacity-100" : "top-[-300px] opacity-0"}`}
      >
        <ul className="flex flex-col items-center gap-6 py-6 text-gray-200">
          {["home", "about", "skills", "projects", "contact"].map((item) => (
            <li key={item} onClick={() => setOpen(false)}>
              <a
                href={`#${item}`}
                className="hover:text-blue-400 text-lg transition duration-300"
              >
                {item.charAt(0).toUpperCase() + item.slice(1)}
              </a>
            </li>
          ))}
        </ul>
      </div>

    </nav>
  );
};

export default Navbar;