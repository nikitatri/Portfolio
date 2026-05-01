import { useState } from "react";
import { FiMenu, FiX } from "react-icons/fi";

const Navbar = () => {
  const [open, setOpen] = useState(false);

  return (
    <nav className="fixed top-0 w-full backdrop-blur-md z-50 bg-gray-800">
      <div className="flex justify-between items-center px-8 py-3">

        {/* LOGO */}
        <h1 className="text-3xl font-bold text-white">Nikita</h1>

        {/* DESKTOP MENU */}
        <div className="space-x-6 hidden md:block text-white">
          <a href="#about" className="hover:text-gray-300 transition">About</a>
           <a href="#education" className="hover:text-gray-300 transition">Education</a>
          <a href="#projects" className="hover:text-gray-300 transition">Projects</a>
          <a href="#experience" className="hover:text-gray-300 transition">Experience</a>
          <a href="#skills" className="hover:text-gray-300 transition">Skills</a>
          <a href="#contact" className="hover:text-gray-300 transition">Contact</a>
        </div>

        {/* MOBILE ICON */}
        <div className="md:hidden text-white text-2xl">
          <button onClick={() => setOpen(!open)}>
            {open ? <FiX /> : <FiMenu />}
          </button>
        </div>
      </div>

      {/* MOBILE MENU */}
      {open && (
        <div className="md:hidden bg-gray-900 text-white flex flex-col items-center py-6 space-y-6">
          <a href="#about" onClick={() => setOpen(false)} className="hover:text-gray-300">About</a>
           <a href="#education" onClick={() => setOpen(false)} className="hover:text-gray-300">Education</a>
          <a href="#projects" onClick={() => setOpen(false)} className="hover:text-gray-300">Projects</a>
          <a href="#experience" onClick={() => setOpen(false)} className="hover:text-gray-300">Experience</a>
          <a href="#skills" onClick={() => setOpen(false)} className="hover:text-gray-300">Skills</a>
          <a href="#contact" onClick={() => setOpen(false)} className="hover:text-gray-300">Contact</a>
        </div>
      )}
    </nav>
  );
};

export default Navbar;